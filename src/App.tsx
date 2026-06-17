import { HashRouter, Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { BlindBoxPage } from './routes/BlindBoxPage'
import { PetDetailPage } from './routes/PetDetailPage'

export default function App() {
  return (
    <HashRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<BlindBoxPage />} />
          <Route path="/pet" element={<PetDetailPage />} />
          <Route path="/pet/:id" element={<PetDetailPage />} />
        </Routes>
      </AppShell>
    </HashRouter>
  )
}
