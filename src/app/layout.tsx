import type { Metadata } from "next";
import "./globals.css";
import "./layout.css";
import NavigatorPages from "./components/NavigatorPages";

export const metadata: Metadata = {
    title: "FrontOrdinario",
    description: "Aplicación Next.js",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es">
            <body>
                <div className="MainContainer">
                    <header className="Header">
                        <h1>RickyMortiapp</h1>
                        <NavigatorPages />
                    </header>
                    <main className="Content">
                        {children}
                    </main>
                </div>
            </body>
        </html>
    );
}