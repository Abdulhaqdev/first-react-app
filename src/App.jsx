import ArticleGrid from './components/ArticleGrid';
import CatApp from './components/cat/CatApp';
import ContactList from './components/ContactList';
import TodoList from './components/TodoList';
import Weather from './components/Weather';
import './style.css';

const App = () => {
  return (
    <div className="min-h-screen bg-dark-bg">
      <main className="mx-auto max-w-7xl px-4 py-8">
        <section className="mb-8">
          <Weather />
        </section>

        <section className="mb-8">
          <CatApp />
        </section>

        <section className="mt-12">
          <ArticleGrid />
        </section>

        <ContactList />

        <TodoList />
      </main>
    </div>
  );
};

export default App;
