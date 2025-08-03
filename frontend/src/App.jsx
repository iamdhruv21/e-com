import { Outlet } from "react-router-dom";
import Navigation from "./pages/Auth/Navigation";
import { Toaster } from "sonner";

const App = () => {
    return (
        <>
            {/* Sonner Toast Provider with custom styling */}
            <Toaster
                richColors
                toastOptions={{
                    classNames: {
                        toast: "rounded-lg p-4 shadow-md",
                        success: "bg-success/10 text-success",
                        error: "bg-danger/10 text-danger",
                        warning: "bg-yellow-100 text-yellow-800",
                        info: "bg-info/10 text-info"
                    },
                }}
            />

            <div className="flex justify-center items-center">
                <Navigation />
                <main className="flex-1 transition-all duration-300 ease-in-out px-6">
                    <Outlet />
                </main>
            </div>
        </>
    );
};

export default App;