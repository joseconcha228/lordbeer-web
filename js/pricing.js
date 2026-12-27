(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.LordBeerPricing = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  const UNIT = 3000;
  const PACKS = [
    { size: 1, price: 3000, label: "Botella" },
    { size: 4, price: 10000, label: "Pack de 4" },
    { size: 6, price: 12000, label: "Pack de 6" },
  ];

  function formatCLP(value) {
    return "$" + Math.round(value).toLocaleString("es-CL");
  }

  function optimalPacks(bottleCount) {
    const n = Math.max(0, Math.floor(Number(bottleCount) || 0));
    const dp = new Array(n + 1).fill(Number.POSITIVE_INFINITY);
    const choice = new Array(n + 1).fill(0);
    dp[0] = 0;

    for (let i = 1; i <= n; i += 1) {
      for (const pack of PACKS) {
        if (i >= pack.size && dp[i - pack.size] + pack.price <= dp[i]) {
          dp[i] = dp[i - pack.size] + pack.price;
          choice[i] = pack.size;
        }
      }
    }

    const counts = { 1: 0, 4: 0, 6: 0 };
    let remaining = n;
    while (remaining > 0) {
      const size = choice[remaining];
      counts[size] += 1;
      remaining -= size;
    }

    const singlesTotal = n * UNIT;
    return {
      bottles: n,
      total: n === 0 ? 0 : dp[n],
      counts,
      savings: Math.max(0, singlesTotal - (n === 0 ? 0 : dp[n])),
      singlesTotal,
    };
  }

  function packLines(result) {
    const lines = [];
    if (result.counts[6]) {
      lines.push({
        qty: result.counts[6],
        label: result.counts[6] === 1 ? "Pack de 6" : "Packs de 6",
        amount: result.counts[6] * 12000,
      });
    }
    if (result.counts[4]) {
      lines.push({
        qty: result.counts[4],
        label: result.counts[4] === 1 ? "Pack de 4" : "Packs de 4",
        amount: result.counts[4] * 10000,
      });
    }
    if (result.counts[1]) {
      lines.push({
        qty: result.counts[1],
        label: result.counts[1] === 1 ? "Botella suelta" : "Botellas sueltas",
        amount: result.counts[1] * 3000,
      });
    }
    return lines;
  }

  function upsellMessage(bottleCount) {
    const n = Math.max(0, Math.floor(Number(bottleCount) || 0));
    if (n === 0) return "";

    const current = optimalPacks(n);

    for (let add = 1; add <= 6; add += 1) {
      const next = optimalPacks(n + add);
      if (next.total < current.total) {
        const noun = add === 1 ? "botella" : "botellas";
        return `Agrega ${add} ${noun} más y paga ${formatCLP(next.total)} en vez de ${formatCLP(current.total)}.`;
      }
    }

    if (n < 4) {
      const add = 4 - n;
      const noun = add === 1 ? "botella" : "botellas";
      return `Agrega ${add} ${noun} más y llévate el Pack de 4 a ${formatCLP(10000)}.`;
    }

    if (n < 6) {
      const add = 6 - n;
      const noun = add === 1 ? "botella" : "botellas";
      return `Agrega ${add} ${noun} más y llévate el Pack de 6 a ${formatCLP(12000)}.`;
    }

    const remainder = n % 6;
    if (remainder !== 0) {
      const add = 6 - remainder;
      const next = optimalPacks(n + add);
      const noun = add === 1 ? "botella" : "botellas";
      return `Agrega ${add} ${noun} más y completa otro Pack de 6. Quedarían ${n + add} botellas por ${formatCLP(next.total)}.`;
    }

    return "Estás en el mejor precio por botella: Pack de 6 a $2.000 c/u.";
  }

  return {
    UNIT,
    formatCLP,
    optimalPacks,
    packLines,
    upsellMessage,
  };
});
