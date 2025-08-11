import { useState } from 'react'
import './App.css'
import useFetchAPI from './assets/utils/customHooks/useFetchAPI'
import CategoryList from './assets/components/categories/CategoryList'
import HomePage from './assets/components/pages/HomePage'
import { Routes, Route, Link } from 'react-router-dom'
import Nav from 'react-bootstrap/Nav';
import CategoryPage from './assets/components/pages/CategoryPage'
import RecipeDetailPage from './assets/components/pages/RecipeDetailPage'

function App() {

  const ContactPage = () => <h2>Contact Page</h2>;
  const NotFoundPage = () => <h2>404 - Page Not Found</h2>;

  return (
    <div>
       <Nav defaultActiveKey="/" as="ul">
      <Nav.Item as="li">
        <Nav.Link href="/">Categories</Nav.Link>
      </Nav.Item>
      <Nav.Item as="li">
        <Nav.Link eventKey="link-1">Link</Nav.Link>
      </Nav.Item>
      <Nav.Item as="li">
        <Nav.Link eventKey="link-2">Link</Nav.Link>
      </Nav.Item>
    </Nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:categoryName" element={<CategoryPage />} />
        <Route path="/recipe/:recipeID" element={<RecipeDetailPage />} />
        <Route path="*" element={<NotFoundPage />} /> {/* Fallback for unmatched routes */}
      </Routes>
    </div>
  )
}

export default App
