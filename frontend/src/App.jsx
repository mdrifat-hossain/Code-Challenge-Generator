import { useState } from 'react'
import ClerkProviderWithRoutes from './auth/ClerkProviderWithRoute'
import {Layout} from "./layout/Layout"
import {ChallengeGenerator} from "./Challenge/ChallengeGenerator"
import {HistoryPanel} from "./history/HistoryPanel"
import {AuthenticationPage} from "./auth/AuthenticationPage"
import {Routes, Route} from 'react-router-dom'

import './App.css'

function App() {
  return <ClerkProviderWithRoutes>
    <Routes>
      <Route path="/sign-in/*" element={<AuthenticationPage />}/>
      <Route path="/sign-up" element={<AuthenticationPage />}/>
      <Route element={<Layout />}>
        <Route path="/" element={<ChallengeGenerator />} />
        <Route path="/history" element={<HistoryPanel />} />

      </Route>
    </Routes>
  </ClerkProviderWithRoutes>

}

export default App
