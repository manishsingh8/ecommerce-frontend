import "./globals.css";
import ReduxProvider from "@/providers/ReduxProvider";
import ApolloWrapper from "@/providers/ApolloProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          <ApolloWrapper>
            <TooltipProvider>
              {children}
               <Toaster richColors position="top-right" />
            </TooltipProvider>
          </ApolloWrapper>
        </ReduxProvider>
      </body>
    </html>
  );
}