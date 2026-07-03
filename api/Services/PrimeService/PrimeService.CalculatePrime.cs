using System.Numerics;
using api.Models.Entities.ClientRevenues;
using api.Models.Entities.Contracts;

namespace api.Services.PrimeService;

public partial class PrimeService
{
    public static Func<T1, T2, TResult> Add<T1, T2, TResult>(params Func<T1, T2, TResult>[] function)
        where TResult : IAdditionOperators<TResult, TResult, TResult>,
                        IAdditiveIdentity<TResult, TResult>
    {
        return (x, y) => function
            .Select(f => f(x,y))
            .Aggregate(TResult.AdditiveIdentity, (sum, value) => sum + value);
    }

    public static decimal Cat1Cond1(ClientRevenue clientRevenue, Contract contract)
    {
        if (clientRevenue.CaHt < contract.Cat1Threshold1)
        {
            return clientRevenue.CaHt*(contract.Cat1Rate1/100);
        }
        return 0;
    }

    public static decimal Cat1Cond2(ClientRevenue clientRevenue, Contract contract)
    {
        if (contract.Cat1Threshold1 <= clientRevenue.CaHt && clientRevenue.CaHt <= contract.Cat1Threshold2)
        {
            return clientRevenue.CaHt*(contract.Cat1Rate2/100);
        }
        return 0;
    }

    public static decimal Cat1Cond3(ClientRevenue clientRevenue, Contract contract)
    {
        if (contract.Cat1Threshold2 < clientRevenue.CaHt && clientRevenue.CaHt <= contract.Cat1Threshold3)
        {
            return clientRevenue.CaHt*(contract.Cat1Rate3/100);
        }
        return 0;
    }

    public static decimal Cat1Cond4(ClientRevenue clientRevenue, Contract contract)
    {
        if (contract.Cat1Threshold3 < clientRevenue.CaHt)
        {
            return clientRevenue.CaHt*(contract.Cat1Rate4/100);
        }
        return 0;
    }

    public static decimal PrimeCat1(ClientRevenue clientRevenue, Contract contract)
    {
        return Add<ClientRevenue, Contract, decimal>(Cat1Cond1, Cat1Cond2, Cat1Cond3, Cat1Cond4)(clientRevenue, contract);
    }

    public static decimal PrimeCat2(ClientRevenue clientRevenue, Contract contract)
    {
        if (contract.Cat1Threshold1 <= clientRevenue.CaHt)
        {
            return clientRevenue.CaWeb*(contract.Cat2Rate/100);
        }
        return 0;
    }

    public static decimal TotalPrime(ClientRevenue clientRevenue, Contract contract)
    {
        return Add<ClientRevenue, Contract, decimal>(PrimeCat1, PrimeCat2)(clientRevenue, contract);
    }

}