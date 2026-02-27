'use strict';

/* ======================================================
   SMARTSAVE - SISTEMA FINTECH COMPLETO FUNCIONAL
   ====================================================== */

class BaseGoal {

    #id;
    #name;
    #targetAmount;
    #currentAmount;
    #active;
    #dateCreated;

    static lastId = 0;

    constructor(name, targetAmount) {

        if (this.constructor === BaseGoal) {
            throw new Error("BaseGoal es abstracta.");
        }

        this.#id = ++BaseGoal.lastId;
        this.#name = name;
        this.#targetAmount = parseFloat(targetAmount);
        this.#currentAmount = 0;
        this.#active = true;
        this.#dateCreated = new Date();
    }

    get id() { return this.#id; }
    get name() { return this.#name; }
    get targetAmount() { return this.#targetAmount; }
    get currentAmount() { return this.#currentAmount; }
    get isActive() { return this.#active; }

    addAmount(amount) {
        this.#currentAmount += amount;
    }

    withdrawAmount(amount) {
        this.#currentAmount -= amount;
        if (this.#currentAmount < 0) this.#currentAmount = 0;
    }

    getProgress() {
        return Math.min((this.#currentAmount / this.#targetAmount) * 100, 100);
    }

    getInfo() {
        throw new Error("Debe implementar getInfo()");
    }
}

class SavingsGoal extends BaseGoal {
    getInfo() { return `🎯 ${this.name}`; }
}

class EmergencyFund extends BaseGoal {
    getInfo() { return `🚨 ${this.name}`; }
}

class InvestmentGoal extends BaseGoal {
    getInfo() { return `📈 ${this.name}`; }
}

class Person {

    #id;
    #name;
    #email;

    static lastId = 0;

    constructor(name, email) {
        this.#id = ++Person.lastId;
        this.#name = name;
        this.#email = email;
    }

    get id() { return this.#id; }
    get name() { return this.#name; }
    get email() { return this.#email; }
}

class Client extends Person {}
class Admin extends Person {}

class Transaction {

    #id;
    #type;
    #amount;
    #description;
    #date;

    static lastId = 0;

    constructor(type, amount, description) {
        this.#id = ++Transaction.lastId;
        this.#type = type;
        this.#amount = parseFloat(amount);
        this.#description = description;
        this.#date = new Date();
    }

    get type() { return this.#type; }
    get amount() { return this.#amount; }
    get description() { return this.#description; }
    get date() { return this.#date; }
}

class SmartSaveSystem {

    #goals = [];
    #users = [];
    #transactions = [];

    static VERSION = "3.0.0";

    constructor() {
        this.load();
    }

    /* ================= GOALS ================= */

    addGoal(goal) {
        this.#goals.push(goal);
        this.save();
        this.renderGoals();
        this.renderStats();
    }

    /* ================= USERS ================= */

    addUser(user) {
        this.#users.push(user);
        this.save();
        this.renderUsers();
        this.renderStats();
    }

    /* ================= TRANSACTIONS ================= */

    addTransaction(transaction) {

        this.#transactions.push(transaction);

        if (this.#goals.length > 0) {

            const goal = this.#goals[0];

            if (transaction.type === "Ahorro") {
                goal.addAmount(transaction.amount);
            } else {
                goal.withdrawAmount(transaction.amount);
            }
        }

        this.save();
        this.renderTransactions();
        this.renderGoals();
        this.renderStats();
    }

    /* ================= STATS ================= */

    getStats() {
        const totalAhorrado = this.#goals.reduce((sum, g) => sum + g.currentAmount, 0);

        return {
            metas: this.#goals.length,
            usuarios: this.#users.length,
            ahorrado: totalAhorrado
        };
    }

    /* ================= STORAGE ================= */

    save() {
        const data = {
            goals: this.#goals.map(g => ({
                name: g.name,
                targetAmount: g.targetAmount,
                currentAmount: g.currentAmount
            })),
            users: this.#users.map(u => ({
                name: u.name,
                email: u.email
            })),
            transactions: this.#transactions.map(t => ({
                type: t.type,
                amount: t.amount,
                description: t.description
            }))
        };

        localStorage.setItem("smartsave", JSON.stringify(data));
    }

    load() {
        const data = JSON.parse(localStorage.getItem("smartsave"));
        if (!data) return;

        this.#goals = data.goals.map(g => {
            const goal = new SavingsGoal(g.name, g.targetAmount);
            goal.addAmount(g.currentAmount);
            return goal;
        });

        this.#users = data.users.map(u => new Client(u.name, u.email));
        this.#transactions = data.transactions.map(t => new Transaction(t.type, t.amount, t.description));
    }

    /* ================= RENDER ================= */

    renderGoals() {
        const container = document.getElementById("item-list");
        if (!container) return;

        container.innerHTML = "";

        this.#goals.forEach(goal => {
            container.innerHTML += `
                <div class="item-card">
                    <h3>${goal.getInfo()}</h3>
                    <p>Objetivo: $${goal.targetAmount}</p>
                    <p>Actual: $${goal.currentAmount}</p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width:${goal.getProgress()}%"></div>
                    </div>
                </div>
            `;
        });
    }

    renderUsers() {
        const container = document.getElementById("listaUsuarios");
        if (!container) return;

        container.innerHTML = "";

        this.#users.forEach(user => {
            container.innerHTML += `
                <div class="item-card">
                    <h3>${user.name}</h3>
                    <p>${user.email}</p>
                </div>
            `;
        });
    }

    renderTransactions() {
        const container = document.getElementById("listaMovimientos");
        if (!container) return;

        container.innerHTML = "";

        this.#transactions.forEach(t => {
            container.innerHTML += `
                <div class="item-card">
                    <p><strong>${t.type}</strong> - $${t.amount}</p>
                    <p>${t.description}</p>
                </div>
            `;
        });
    }

    renderStats() {

        const stats = this.getStats();

        document.getElementById("stat-total")?.innerText = stats.metas;
        document.getElementById("stat-ahorrado")?.innerText = "$" + stats.ahorrado;
        document.getElementById("stat-usuarios")?.innerText = stats.usuarios;

        const statsPage = document.getElementById("stats");

        if (statsPage) {
            statsPage.innerHTML = `
                <div class="stats-grid">
                    <div class="stat-card">
                        <span class="stat-value">${stats.metas}</span>
                        <span class="stat-label">Metas</span>
                    </div>
                    <div class="stat-card">
                        <span class="stat-value">${stats.usuarios}</span>
                        <span class="stat-label">Usuarios</span>
                    </div>
                    <div class="stat-card">
                        <span class="stat-value">$${stats.ahorrado}</span>
                        <span class="stat-label">Total Ahorrado</span>
                    </div>
                </div>
            `;
        }
    }
}

const system = new SmartSaveSystem();

document.addEventListener("DOMContentLoaded", () => {
    system.renderGoals();
    system.renderUsers();
    system.renderTransactions();
    system.renderStats();
});

/* FUNCIONES GLOBALES */

window.crearUsuario = function () {

    const nombre = document.getElementById("nombreUsuario").value;
    const email = document.getElementById("emailUsuario").value;

    if (!nombre || !email) return alert("Completa los campos");

    system.addUser(new Client(nombre, email));

    document.getElementById("nombreUsuario").value = "";
    document.getElementById("emailUsuario").value = "";
};

window.registrarMovimiento = function () {

    const tipo = document.getElementById("tipoMovimiento").value;
    const monto = document.getElementById("monto").value;
    const descripcion = document.getElementById("descripcion").value;

    if (!tipo || !monto) return alert("Completa los campos");

    system.addTransaction(new Transaction(tipo, monto, descripcion));

    document.getElementById("tipoMovimiento").value = "";
    document.getElementById("monto").value = "";
    document.getElementById("descripcion").value = "";
};

document.getElementById("item-form")?.addEventListener("submit", function (e) {

    e.preventDefault();

    const inputs = this.querySelectorAll("input");
    const name = inputs[0].value;
    const target = inputs[1].value;

    if (!name || !target) return alert("Completa los campos");

    system.addGoal(new SavingsGoal(name, target));

    this.reset();
});