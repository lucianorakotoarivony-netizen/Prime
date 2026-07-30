import { ClientRevenueResponse, ContractResponse, PrimeResponse } from "../models/site.models";

export type OnInitUpdateData = {
    contracts: ContractResponse[];
    clientRevenue: ClientRevenueResponse;
    clientRevenues: ClientRevenueResponse[];
    primes: PrimeResponse[];
};