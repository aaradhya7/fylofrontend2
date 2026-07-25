import { Routes, Route } from 'react-router-dom'
import { FynsecLayout } from './components/Fynsec/FynsecLayout'
import { FynsecHomePage } from './components/Fynsec/FynsecHomePage'
import { FynsecFeaturesPage } from './pages/fynsec/FynsecFeaturesPage'
import { FynsecDirectSharePage } from './pages/fynsec/FynsecDirectSharePage'
import { FynsecNearbySharePage } from './pages/fynsec/FynsecNearbySharePage'
import { FynsecUsernameSharePage } from './pages/fynsec/FynsecUsernameSharePage'
import { FynsecLinkSharePage } from './pages/fynsec/FynsecLinkSharePage'
import { FynsecSecurityPage } from './pages/fynsec/FynsecSecurityPage'
import { FynsecAboutPage } from './pages/fynsec/FynsecAboutPage'
import { FynsecDownloadPage } from './pages/fynsec/FynsecDownloadPage'
import { FynsecLoginPage } from './pages/fynsec/FynsecLoginPage'
import { FynsecSignupPage } from './pages/fynsec/FynsecSignupPage'
import { AuthProvider } from './context/AuthContext'
import { TransferProvider } from './context/TransferContext'
import { ToastProvider } from './components/common/Toast'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <AuthProvider>
      <TransferProvider>
        <ToastProvider>
          <Routes>
            {/* Fynsec Ecosystem */}
            <Route path="/" element={<FynsecLayout />}>
              <Route index element={<FynsecHomePage />} />
              <Route path="features" element={<FynsecFeaturesPage />} />
              <Route path="features/direct-share" element={<FynsecDirectSharePage />} />
              <Route path="features/nearby-share" element={<FynsecNearbySharePage />} />
              <Route path="features/username-share" element={<FynsecUsernameSharePage />} />
              <Route path="features/link-share" element={<FynsecLinkSharePage />} />
              <Route path="security" element={<FynsecSecurityPage />} />
              <Route path="about" element={<FynsecAboutPage />} />
              <Route path="download" element={<FynsecDownloadPage />} />
              <Route path="login" element={<FynsecLoginPage />} />
              <Route path="signup" element={<FynsecSignupPage />} />
            </Route>


            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </ToastProvider>
      </TransferProvider>
    </AuthProvider>
  )
}
