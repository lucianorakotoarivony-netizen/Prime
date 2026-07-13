
export interface AuthResponse{
    id: string,
    token: string,
    username: string,
    role: string
}

export interface RegisterDto{
    email: string,
    username: string,
    role: string,
    password: string
}

export interface LoginDto{
    username: string,
    password: string,
}

export interface ContractResponse{
    id: number,
    clientName: string,
    contractDate: string,
    createdBy: string,
    isActive: boolean,
    cat1Threshold1: number,
    cat1Threshold2: number,
    cat1Threshold3: number,
    cat1Rate1: number,
    cat1Rate2: number,
    cat1Rate3: number,
    cat1Rate4: number,
    cat2Rate: number,
}

export interface CreateContract{
    clientName: string,
    contractDate: string,
    cat1Threshold1: number,
    cat1Threshold2: number,
    cat1Threshold3: number,
    cat1Rate1: number,
    cat1Rate2: number,
    cat1Rate3: number,
    cat1Rate4: number,
    cat2Rate: number,
}

export interface UpdateContract{
    clientName: string,
    contractDate: string,
    cat1Threshold1: number,
    cat1Threshold2: number,
    cat1Threshold3: number,
    cat1Rate1: number,
    cat1Rate2: number,
    cat1Rate3: number,
    cat1Rate4: number,
    cat2Rate: number,
}

export interface ClientRevenueResponse{
    id: number,
    contractId: number,
    clientName: string,
    isActive: boolean,
    caHt: number,
    caWeb: number,
    createdBy: string,
}

export interface CreateClientRevenue{
    contractId: number,
    caHt: number,
    caWeb: number
}

export interface UpdateClientRevenue{
    contractId: number,
    caHt: number,
    caWeb: number
}

export interface PrimeResponse{
    id: number,
    contractId: number,
    clientRevenueId: number,
    clientName: string,
    isActive: boolean,
    primeCat1: number,
    primeCat2: number,
    totalPrime: number,
}

export interface CreatePrime{
    contractId: number,
    clientRevenueId: number,
}
export interface UpdatePrime{
    contractId: number,
    clientRevenueId: number,
}