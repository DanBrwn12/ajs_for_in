function orderByProps(object, order = []) {
    const result = []

    for (const key of order) {
        if(key in object) {
            result.push({key, value: object[key]})
        }
        
    }

    const remining = []

    for (const prop in object) {
        if (!order.includes(prop)) {
            remining.push({key: prop, value: object[prop]})
        }
    }

    remining.sort((a, b) => {
        return a.key.localeCompare(b.key)
    })

    return [...result, ...remining]

}

export { orderByProps }