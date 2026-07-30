namespace api.Domain.Calculs

type ClientRevenue = { CaHt: decimal; CaWeb: decimal}

type Contract = {
    Cat1Threshold1: decimal; Cat1Threshold2: decimal; Cat1Threshold3: decimal
    Cat1Rate1: decimal; Cat1Rate2: decimal; Cat1Rate3: decimal; Cat1Rate4: decimal
    Cat2Rate: decimal
}

module PrimeCalculator =

    let private add (functions: (ClientRevenue -> Contract -> decimal) list) (clientRevenue: ClientRevenue) (contract: Contract) =
        functions
        |> List.sumBy(fun f -> f clientRevenue contract)

    let primeCat1 (clientRevenue: ClientRevenue) (contract: Contract): decimal =
        let rate: decimal = 
            match clientRevenue.CaHt with
                | (ca: decimal) when ca < contract.Cat1Threshold1 -> contract.Cat1Rate1
                | (ca: decimal) when ca < contract.Cat1Threshold2 -> contract.Cat1Rate2
                | (ca: decimal) when ca < contract.Cat1Threshold3 -> contract.Cat1Rate3
                | _ -> contract.Cat1Rate4
        clientRevenue.CaHt * (rate / 100m)
    
    let primeCat2 (clientRevenue: ClientRevenue) (contract: Contract): decimal =
        if contract.Cat1Threshold1 <= clientRevenue.CaHt then
            clientRevenue.CaWeb * (contract.Cat2Rate / 100m)
        else 0m

    let totalPrime (clientRevenue:ClientRevenue) (contract: Contract) =
        add [primeCat1; primeCat2] clientRevenue contract

    
 