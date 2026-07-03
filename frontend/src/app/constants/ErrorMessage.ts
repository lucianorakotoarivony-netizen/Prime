
export const ErrorMessage = {
    rollbackError: "La création de la prime a échoué. Le CA a été supprimé.",
    genericErrorMessage: "Une erreur est survenue.",
    criticalError: "Houston, on a un problème ! CA créé mais prime absente. Le rollback a également échoué. Contactez l'administrateur.",
    notId: "Aucune id valide dans l'url",
    contractNotFound: (id: number | undefined) => {
        if (typeof id === "number"){
            return `Aucun contrat avec l'id ${id} n'a été trouvé` as const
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