import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";

// Membuat instance QueryClient
const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      {/* Toaster, Sonner, dan TooltipProvider dihapus 
          agar tidak menyebabkan error 'Failed to resolve import'
      */}
      <BrowserRouter>
        <Routes>
          {/* Halaman Utama */}
          <Route path="/" element={<Index />} />
          
          {/* Route "*" menangkap semua URL yang tidak terdaftar 
              dan mengarahkannya ke halaman NotFound 
          */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;