
export const ErrorMessage = {
    rollbackError: "La création de la prime a échoué. Le CA a été supprimé.",
    genericErrorMessage: "Une erreur est survenue.",
    criticalError: "Houston, on a un problème ! CA créé mais prime absente. Le rollback a également échoué. Contactez l'administrateur.",
    notId: "Aucune id valide dans l'url",
    nullOrUndefined:"Ma main à couper que null ou undefined n'est pas ce que tu attends",
    contractNotFound: (id: number | undefined | null) => {
        if (typeof id === "number"){
            return `Aucun contrat avec l'id ${id} n'a été trouvé` as const
        } else if(typeof id === null){
            return "Jusqu'à preuve du contraire, null n'est pas un id valide" as const
        }
        return "Jusqu'à preuve du contraire, undefined n'est pas un id valide" as const
    },
    primeNotFound: (id: number | undefined) => {
        if (typeof id === "number"){
            return `Aucune prime avec l'id ${id} n'a été trouvé` as const
        }
        return "Jusqu'à preuve du contraire, undefined n'est pas un id valide" as const
    },
    orphanCA: (clientRevenueId: number) => `Aucune prime trouvée pour le CA ID ${clientRevenueId}` as const
} as const;