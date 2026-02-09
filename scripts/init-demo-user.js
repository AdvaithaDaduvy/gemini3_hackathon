// This script initializes the demo user in localStorage
// Run this once to set up demo data

const demoUser = {
  id: '1',
  email: 'demo@example.com',
  password: 'demo123',
  name: 'Alex Johnson',
  financialGoals: ['Save 6 months emergency fund', 'Invest in index funds', 'Buy a house in 5 years'],
  riskTolerance: 'moderate',
  monthlyBudget: 5000,
}

const demoSnapshots = [
  {
    id: '1',
    month: '2024-09',
    income: 5500,
    expenses: 3200,
    savings: 2300,
    majorEvents: ['Started new job'],
    notes: 'Good month, got a promotion with salary increase',
    createdAt: '2024-09-15T10:30:00Z',
  },
  {
    id: '2',
    month: '2024-10',
    income: 5500,
    expenses: 3450,
    savings: 2050,
    majorEvents: ['Car maintenance', 'Wedding gift'],
    notes: 'Higher expenses due to unexpected car repairs',
    createdAt: '2024-10-15T10:30:00Z',
  },
  {
    id: '3',
    month: '2024-11',
    income: 5500,
    expenses: 3100,
    savings: 2400,
    majorEvents: ['Thanksgiving expenses'],
    notes: 'Spent more on groceries and travel for holidays',
    createdAt: '2024-11-15T10:30:00Z',
  },
  {
    id: '4',
    month: '2024-12',
    income: 6200,
    expenses: 3800,
    savings: 2400,
    majorEvents: ['Holiday bonuses', 'Christmas shopping'],
    notes: 'Received year-end bonus, managed expenses well',
    createdAt: '2024-12-15T10:30:00Z',
  },
  {
    id: '5',
    month: '2025-01',
    income: 5500,
    expenses: 2800,
    savings: 2700,
    majorEvents: ['New Year resolution started'],
    notes: 'Started budgeting app, reduced dining out expenses',
    createdAt: '2025-01-15T10:30:00Z',
  },
  {
    id: '6',
    month: '2025-02',
    income: 5500,
    expenses: 3100,
    savings: 2400,
    majorEvents: ['Investments made'],
    notes: 'Started investing $500/month in index funds',
    createdAt: '2025-02-08T10:30:00Z',
  },
]

// Initialize users array with demo user
const existingUsers = JSON.parse(localStorage.getItem('finwise-users') || '[]')
if (!existingUsers.some(u => u.email === demoUser.email)) {
  existingUsers.push(demoUser)
  localStorage.setItem('finwise-users', JSON.stringify(existingUsers))
  console.log('Demo user initialized:', demoUser.email)
}

// Initialize demo snapshots
if (!localStorage.getItem('finwise-snapshots-demo-initialized')) {
  localStorage.setItem('finwise-snapshots-demo', JSON.stringify(demoSnapshots))
  localStorage.setItem('finwise-snapshots-demo-initialized', 'true')
  console.log('Demo snapshots initialized')
}

console.log('Demo data setup complete!')
console.log('Login with:')
console.log('Email: demo@example.com')
console.log('Password: demo123')
