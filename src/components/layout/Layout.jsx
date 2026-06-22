import Header from './Header';
import Footer from './Footer';

function Layout({ children }) {
  return (
    <main className="app">
      <Header />
      <div className="container">
        {children}
      </div>
      <Footer />
    </main>
  );
}

export default Layout;
