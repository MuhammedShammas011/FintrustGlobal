import { Routes, Route, useLocation, BrowserRouter as Router } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'
import MonthlyBookkeeping from './pages/MonthlyBookkeeping'
import PayrollManagement from './pages/PayrollManagement'
import CorporateTax from './pages/CorporateTax'
import VatConsultancy from './pages/VatConsultancy'
import ExciseTax from './pages/ExciseTax'
import TaxAudit from './pages/TaxAudit'
import VatPenalties from './pages/VatPenalties'
import AmlCompliance from './pages/AmlCompliance'
import EconomicSubstanceAdvisory from './pages/EconomicSubstanceAdvisory'
import BudgetingForecasting from './pages/BudgetingForecasting'
import CfoOutsourcing from './pages/CfoOutsourcing'
import ErpAccounting from './pages/ErpAccounting'
import OperationsDueDiligence from './pages/OperationsDueDiligence'
import AccountsDueDiligence from './pages/AccountsDueDiligence'
import CommerceDueDiligence from './pages/CommerceDueDiligence'
import TaxDueDiligence from './pages/TaxDueDiligence'
import BusinessManagement360 from './pages/BusinessManagement360'
import Blog from './pages/Blog'
import SoroBlog from './components/SoroBlog'

// Inner component so useLocation works inside Router context
function AppRoutes() {
  const location = useLocation()
  const isSoroCheckOnOtherRoute =
    !location.pathname.startsWith('/blog') &&
    new URLSearchParams(location.search).has('soro_check')

  return (
    <>
      <Navbar />
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/monthly-bookkeeping" element={<MonthlyBookkeeping />} />
          <Route path="/payroll-management" element={<PayrollManagement />} />
          <Route path="/corporate-tax" element={<CorporateTax />} />
          <Route path="/vat-consultancy" element={<VatConsultancy />} />
          <Route path="/excise-tax" element={<ExciseTax />} />
          <Route path="/tax-audit" element={<TaxAudit />} />
          <Route path="/vat-penalties" element={<VatPenalties />} />
          <Route path="/aml-compliance" element={<AmlCompliance />} />
          <Route path="/economic-substance-advisory" element={<EconomicSubstanceAdvisory />} />
          <Route path="/budgeting-forecasting" element={<BudgetingForecasting />} />
          <Route path="/cfo-outsourcing" element={<CfoOutsourcing />} />
          <Route path="/erp-accounting" element={<ErpAccounting />} />
          <Route path="/operations-due-diligence" element={<OperationsDueDiligence />} />
          <Route path="/accounts-due-diligence" element={<AccountsDueDiligence />} />
          <Route path="/commerce-due-diligence" element={<CommerceDueDiligence />} />
          <Route path="/tax-due-diligence" element={<TaxDueDiligence />} />
          <Route path="/360-business-management" element={<BusinessManagement360 />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/*" element={<Blog />} />
        </Routes>
      </PageTransition>
      {isSoroCheckOnOtherRoute && (
        <div className="sr-only" aria-hidden="true">
          <SoroBlog />
        </div>
      )}
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppRoutes />
      </Router>
    </ThemeProvider>
  )
}
