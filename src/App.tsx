import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Dashboard } from './pages/Dashboard'
import { TransactionList } from './pages/TransactionList'
import { AddTransaction } from './pages/AddTransaction'

function App() {
  return (
    <BrowserRouter>
      <div className="max-w-[402px] mx-auto min-h-screen bg-bg-page shadow-xl">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<TransactionList />} />
          <Route path="/add" element={<AddTransaction />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
