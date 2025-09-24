import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ProductProvider } from './context/ProductContext';
import Navbar from './components/common/Navbar';
import AdminProducts from './pages/admin/AdminProducts';
import ProductForm from './pages/admin/ProductForm';
import StoreFront from './pages/store/StoreFront';
import ProductDetail from './pages/store/ProductDetail';

function App() {
  return (
    <ProductProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main className=" mx-auto px-4 py-8">
            <Routes>
              {/* Admin Routes */}
              <Route path="/admin/products" element={<AdminProducts />} />
              <Route path="/admin/products/edit/:id" element={<ProductForm />} />
              
              {/* Store Routes */}
              <Route path="/" element={<StoreFront />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              
              {/* Redirects */}
              <Route path="/admin" element={<Navigate to="/admin/products" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <ToastContainer 
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </Router>
    </ProductProvider>
  );
}

export default App;
