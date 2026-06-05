import { orderByProps } from "../index"

describe("orderByProps", () => {
    it("должен вернуть все свойства в указанном порядке, затем по алфавиут", () => {
        const obj = {
            name: "мечник",
            health: 10,
            level: 2,
            attack: 80,
            defence: 40
        }

        const result = [
            {key: "name", value: "мечник"}, 
            {key: "level", value: 2},
            {key: "attack", value: 80},
            {key: "defence", value: 40},
            {key: "health", value: 10}
        ]
        
        expect(orderByProps(obj, ["name", "level"])).toEqual(result)
 
    })

    it("Должен вернуть исходный объект при не заданной сортировке", () => {
        const obj = {
            name: "мечник",
            health: 10,
        }

        const result = [
            {key: "health", value: 10},
            {key: "name", value: "мечник"}
        ]

        expect(orderByProps(obj)).toEqual(result)
    })

    it("Должен вернуть пустой объект при переданном пустом объекте", () => {
        expect(orderByProps({})).toEqual([])
    })

    it("должен вернуть корректный объект с заднным не существующим параметром", () => {
        const obj = {
            name: "мечник",
            health: 10,
            level: 2,
            attack: 80,
            defence: 40
        }
        
        const result = [
            {key: "level", value: 2},
            {key: "attack", value: 80},
            {key: "defence", value: 40},
            {key: "health", value: 10},
            {key: "name", value: "мечник"}
        ]

        expect(orderByProps(obj, ["status", "level"])).toEqual(result)
    })
})