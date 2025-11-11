import { Link, Route, Routes } from 'react-router-dom'
import { Container, Flex, Heading, Spacer } from '@chakra-ui/react'
import SearchPage from './pages/SearchPage'
import DetailPage from './pages/DetailPage'
import './App.css'

function App() {
  return (
    <Container maxW="6xl" py={6}>
      <Flex as="header" align="center" mb={6} gap={4}>
        <Heading size="md">
          <Link to="/">Anime Search</Link>
        </Heading>
        <Spacer />
      </Flex>

      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/anime/:id" element={<DetailPage />} />
      </Routes>
    </Container>
  )
}

export default App