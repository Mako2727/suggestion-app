export type Suggestion = {
    term: string;
    score: number;
};

/**
 * Calcule le nombre de différences entre deux chaînes
 */
function differenceScore(search: string, terme: string): number {

   
    if (terme.length !== search.length) {//je tiens compte de la longueur des deux mots a comparer
        return Infinity;
    }

    let differences = 0;

    for (let i = 0; i < search.length; i++) {
        if (search[i] !== terme[i]) {
            differences++;
        }
    }

    return differences;
}



/**
 * recherche un candidat (via fenêtre glissante).
 * Retourne les N meilleures suggestions
 */
export function suggestTerms(
    search: string,
    terms: string[],
    limit: number
): Suggestion[] {

    const results: Suggestion[] = [];

    for (const term of terms) {

        const score = differenceScore(search, term); 

        if (score !== Infinity) {
            results.push({
                term,
                score
            });
        }
    }

    return results
        .sort((a, b) => {

            // 1. score (priorité principale)
            if (a.score !== b.score) {
                return a.score - b.score;
            }

            // 2. proximité de longueur
            const diffA = Math.abs(a.term.length - search.length);
            const diffB = Math.abs(b.term.length - search.length);

            if (diffA !== diffB) {
                return diffA - diffB;
            }

            // 3. ordre alphabétique
            return a.term.localeCompare(b.term);
        })
        .slice(0, limit);
}