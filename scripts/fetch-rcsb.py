#!/usr/bin/env python3
"""
Regenerate src/data/proteins.ts from the RCSB PDB REST API.

Every structural field written into proteins.ts comes from the API response. Nothing is
typed in from memory. If a PDB identifier does not exist, the script fails loudly rather
than writing a placeholder.

Usage:  python3 scripts/fetch-rcsb.py
"""
import json
import sys
import urllib.request
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "proteins.ts"
CURATED = Path(__file__).resolve().parent / "curated.json"


def get(url: str):
    with urllib.request.urlopen(url, timeout=40) as r:
        return json.load(r)


def fetch(pdb: str) -> dict:
    e = get(f"https://data.rcsb.org/rest/v1/core/entry/{pdb}")
    info = e["rcsb_entry_info"]
    cit = e.get("rcsb_primary_citation", {}) or {}
    n = info.get("polymer_entity_count_protein", 0)
    organisms, entities, genes, uniprot = [], [], [], []
    for i in range(1, n + 1):
        pe = get(f"https://data.rcsb.org/rest/v1/core/polymer_entity/{pdb}/{i}")
        entities.append(pe["rcsb_polymer_entity"].get("pdbx_description", ""))
        for s in pe.get("rcsb_entity_source_organism", []) or []:
            o = s.get("ncbi_scientific_name") or s.get("scientific_name")
            if o and o not in organisms:
                organisms.append(o)
            for g in s.get("rcsb_gene_name") or []:
                if g.get("value") and g["value"] not in genes:
                    genes.append(g["value"])
        ids = pe.get("rcsb_polymer_entity_container_identifiers", {})
        for c in ids.get("reference_sequence_identifiers", []) or []:
            if c.get("database_name") == "UniProt" and c["database_accession"] not in uniprot:
                uniprot.append(c["database_accession"])
    method = info.get("experimental_method")
    if not isinstance(method, str):
        method = (method or [""])[0]
    return dict(
        title=e["struct"]["title"],
        method=method,
        resolution=(info.get("resolution_combined") or [None])[0],
        released=(e.get("rcsb_accession_info", {}) or {}).get("initial_release_date", "")[:10],
        organisms=organisms,
        entities=entities,
        genes=genes[:4],
        uniprot=uniprot[:4],
        citation=dict(
            title=cit.get("title"),
            journal=cit.get("journal_abbrev"),
            year=cit.get("year"),
            doi=cit.get("pdbx_database_id_doi"),
            pubmed=cit.get("pdbx_database_id_pub_med"),
        ),
    )


def main() -> int:
    curated = json.loads(CURATED.read_text())
    rows, seen = [], set()
    for c in curated:
        pdb = c["pdb"].upper()
        if pdb in seen:
            print(f"duplicate PDB id: {pdb}", file=sys.stderr)
            return 1
        seen.add(pdb)
        print("fetching", pdb, file=sys.stderr)
        rows.append({**c, "pdb": pdb, **fetch(pdb)})

    header = OUT.read_text().split("export const PROTEINS")[0]
    OUT.write_text(header + "export const PROTEINS: Protein[] = " + json.dumps(rows, indent=2) + ";\n")
    print(f"wrote {len(rows)} entries to {OUT}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
