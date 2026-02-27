# 💰 Proyecto Semana 03: SmartSave - Sistema Fintech de Ahorro Automático

> 🎯 ÚNICO ENTREGABLE obligatorio para aprobar la semana.

---

## 🏛️ Dominio Asignado

**Fintech - Aplicación de Ahorro Automático**

SmartSave es una plataforma financiera que permite:

- Crear metas de ahorro
- Registrar movimientos financieros
- Gestionar usuarios con roles
- Calcular estadísticas automáticas
- Simular crecimiento financiero

---

## 🎯 Objetivo

Implementar un sistema completo usando:

- Clases ES2023
- Herencia
- Encapsulación con campos privados
- Static blocks
- Métodos estáticos
- Integración con DOM

---

## 🏗️ Arquitectura de Clases (Dominio Fintech)

```
BaseGoal (clase base abstracta)
├── SavingsGoal
├── EmergencyFund
└── InvestmentGoal

Person (clase base)
├── Client
└── Admin

SmartSaveSystem (clase principal)
├── Transaction
```

---

## 🧠 Adaptación del Dominio

| Concepto Genérico | SmartSave Fintech |
|------------------|------------------|
| BaseItem | BaseGoal |
| ItemType1 | SavingsGoal |
| ItemType2 | EmergencyFund |
| ItemType3 | InvestmentGoal |
| Person | Person |
| UserRole1 | Client |
| UserRole2 | Admin |
| MainSystem | SmartSaveSystem |
| Transaction | Transaction |

---

## 💡 Clase Base Abstracta: BaseGoal

Representa cualquier meta financiera.

Incluye:

- #id
- #name
- #targetAmount
- #currentAmount
- #active
- #dateCreated

Métodos:
- activate()
- deactivate()
- getProgress()
- getInfo() (abstracto)

---

## 👥 Sistema de Usuarios

Clase base: `Person`

Roles:

- `Client` → Puede crear metas y registrar movimientos
- `Admin` → Puede gestionar usuarios y ver estadísticas globales

---

## 💳 Sistema de Transacciones

Clase `Transaction`:

- #id
- #type (Ahorro / Retiro)
- #amount
- #date
- #description

---

## 🏦 Clase Principal: SmartSaveSystem

Contiene:

- #goals = []
- #users = []
- #transactions = []

Incluye:

- addGoal()
- removeGoal()
- addUser()
- addTransaction()
- searchGoal()
- filterByType()
- getStats()

Static Block:

- VERSION
- MAX_GOALS

---

## 🔐 Encapsulación

Se utilizan:

- Campos privados `#`
- Getters
- Setters con validación
- Métodos abstractos

---

## 📊 Funcionalidades Implementadas

- CRUD de metas
- Gestión de usuarios
- Registro de movimientos
- Estadísticas automáticas
- Guardado en LocalStorage

---

## 🚀 Tecnologías

- HTML5
- CSS3
- JavaScript ES2023
- Programación Orientada a Objetos

---

## 🎓 Conceptos Aplicados

| Concepto | Aplicación |
|----------|------------|
| Herencia | Especialización de metas |
| Encapsulación | Protección de datos financieros |
| Static Blocks | Configuración del sistema |
| Polimorfismo | Método getInfo() sobrescrito |
| DOM | Integración visual |

---

## 🏁 Conclusión

SmartSave demuestra la aplicación real de POO en un sistema financiero moderno, implementando principios sólidos de arquitectura y encapsulación.

---

Proyecto Week-03 - JavaScript Moderno Bootcamp