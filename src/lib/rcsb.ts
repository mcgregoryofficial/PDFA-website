/**
 * Live access to the whole Protein Data Bank.
 *
 * The curated collection on this site is 37 structures chosen for African health. The library
 * is different: it searches every experimentally determined structure in the PDB — around a
 * quarter of a million of them — straight from the visitor's browser. Both RCSB endpoints send
 * `access-control-allow-origin: *`, so no server or API key is involved and nothing is cached
 * or re-hosted here. Each result links back to rcsb.org.
 */

const SEARCH = 'https://search.rcsb.org/rcsbsearch/v2/query';
const GRAPHQL = 'https://data.rcsb.org/graphql';

export type Hit = {
  pdb: string;
  title: string;
  method: string;
  resolution: number | null;
  released: string;
  organisms: string[];
  molecules: string[];
};

export type SearchResult = { total: number; hits: Hit[] };

type Node = Record<string, unknown>;

/** Full-text search across the PDB. Empty query returns recent releases instead. */
export async function searchPdb(
  text: string,
  { start = 0, rows = 24, signal }: { start?: number; rows?: number; signal?: AbortSignal } = {},
): Promise<SearchResult> {
  const trimmed = text.trim();

  const query: Node = trimmed
    ? { type: 'terminal', service: 'full_text', parameters: { value: trimmed } }
    : {
        type: 'terminal',
        service: 'text',
        parameters: {
          attribute: 'rcsb_entry_info.structure_determination_methodology',
          operator: 'exact_match',
          value: 'experimental',
        },
      };

  const body = {
    query,
    return_type: 'entry',
    request_options: {
      paginate: { start, rows },
      results_content_type: ['experimental'],
      ...(trimmed ? {} : { sort: [{ sort_by: 'rcsb_accession_info.initial_release_date', direction: 'desc' }] }),
    },
  };

  const res = await fetch(SEARCH, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });

  // The search service answers 204 when nothing matches.
  if (res.status === 204) return { total: 0, hits: [] };
  if (!res.ok) throw new Error(`The PDB search service returned ${res.status}.`);

  const json = (await res.json()) as { total_count?: number; result_set?: { identifier: string }[] };
  const ids = (json.result_set ?? []).map((r) => r.identifier);
  if (ids.length === 0) return { total: json.total_count ?? 0, hits: [] };

  return { total: json.total_count ?? ids.length, hits: await fetchEntries(ids, signal) };
}

/** Metadata for many entries in one request. */
export async function fetchEntries(ids: string[], signal?: AbortSignal): Promise<Hit[]> {
  if (ids.length === 0) return [];
  const query = `{
    entries(entry_ids: ${JSON.stringify(ids)}) {
      rcsb_id
      struct { title }
      rcsb_entry_info { experimental_method resolution_combined }
      rcsb_accession_info { initial_release_date }
      polymer_entities {
        rcsb_polymer_entity { pdbx_description }
        rcsb_entity_source_organism { ncbi_scientific_name }
      }
    }
  }`;

  const res = await fetch(GRAPHQL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
    signal,
  });
  if (!res.ok) throw new Error(`The PDB data service returned ${res.status}.`);

  type Entry = {
    rcsb_id: string;
    struct?: { title?: string };
    rcsb_entry_info?: { experimental_method?: string; resolution_combined?: number[] };
    rcsb_accession_info?: { initial_release_date?: string };
    polymer_entities?: {
      rcsb_polymer_entity?: { pdbx_description?: string };
      rcsb_entity_source_organism?: { ncbi_scientific_name?: string }[];
    }[];
  };

  const json = (await res.json()) as { data?: { entries?: Entry[] } };
  const byId = new Map<string, Hit>();

  for (const e of json.data?.entries ?? []) {
    const organisms: string[] = [];
    const molecules: string[] = [];
    for (const pe of e.polymer_entities ?? []) {
      const d = pe.rcsb_polymer_entity?.pdbx_description;
      if (d && !molecules.includes(d)) molecules.push(d);
      for (const s of pe.rcsb_entity_source_organism ?? []) {
        const o = s.ncbi_scientific_name;
        if (o && !organisms.includes(o)) organisms.push(o);
      }
    }
    byId.set(e.rcsb_id, {
      pdb: e.rcsb_id,
      title: e.struct?.title ?? '',
      method: e.rcsb_entry_info?.experimental_method ?? '',
      resolution: e.rcsb_entry_info?.resolution_combined?.[0] ?? null,
      released: (e.rcsb_accession_info?.initial_release_date ?? '').slice(0, 10),
      organisms,
      molecules: molecules.slice(0, 3),
    });
  }

  // keep the order the search service ranked them in
  return ids.map((id) => byId.get(id)).filter((h): h is Hit => Boolean(h));
}

/** Quick-pick searches, weighted to the diseases PDFA works on. */
export const TOPICS: { label: string; query: string }[] = [
  { label: 'Lassa virus', query: 'lassa virus' },
  { label: 'Malaria', query: 'plasmodium falciparum' },
  { label: 'Tuberculosis', query: 'mycobacterium tuberculosis' },
  { label: 'HIV', query: 'human immunodeficiency virus' },
  { label: 'Trypanosoma', query: 'trypanosoma brucei' },
  { label: 'Schistosoma', query: 'schistosoma mansoni' },
  { label: 'Ebola', query: 'ebola virus' },
  { label: 'Sickle cell', query: 'sickle cell haemoglobin' },
  { label: 'De novo design', query: 'de novo designed protein' },
  { label: 'Nanobody', query: 'nanobody' },
];
