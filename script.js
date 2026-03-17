function  existeSoma (numeros, alvo) {
    const vistos = new Set();

    for (const n of numeros){
        const complemento = alvo - n;

        if (vistos.has(complemento)){
            return true;
        }

        vistos.add(n);

    }

    return false;
}