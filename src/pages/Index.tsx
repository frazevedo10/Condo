import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Dashboard } from "@/pages/Dashboard";
import { SearchProviders } from "@/pages/SearchProviders";
import { MyRequests } from "@/pages/MyRequests";
import { Messages } from "@/pages/Messages";
import { Reviews } from "@/pages/Reviews";
import { Profile } from "@/pages/Profile";

const Index = () => {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const handleSearch = (query: string) => {
    // Implementar lógica de busca
    setCurrentPage("search");
    console.log("Buscar por:", query);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard onPageChange={setCurrentPage} onSearch={handleSearch} />;
      case "search":
        return <SearchProviders onPageChange={setCurrentPage} />;
      case "requests":
        return <MyRequests onPageChange={setCurrentPage} />;
      case "messages":
        return <Messages onPageChange={setCurrentPage} />;
      case "reviews":
        return <Reviews onPageChange={setCurrentPage} />;
      case "profile":
        return <Profile onPageChange={setCurrentPage} />;
      default:
        return <Dashboard onPageChange={setCurrentPage} onSearch={handleSearch} />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="flex-1 overflow-auto">
        {renderPage()}
      </main>
    </div>
  );
};

export default Index;
