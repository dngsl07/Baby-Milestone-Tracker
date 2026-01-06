import { Switch, Route, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { useStore } from "@/hooks/use-store";
import { useEffect } from "react";

// Pages
import Home from "@/pages/Home";
import Onboarding from "@/pages/Onboarding";
import LogPage from "@/pages/LogPage";
import MilestonesPage from "@/pages/MilestonesPage";
import ProfilePage from "@/pages/ProfilePage";
import NotFound from "@/pages/not-found";

function PrivateRoute({ component: Component, ...rest }: any) {
  const { profile, loading } = useStore();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!loading && !profile) {
      setLocation("/onboarding");
    }
  }, [profile, loading, setLocation]);

  if (loading) return null; // Or a loading spinner

  return profile ? <Component {...rest} /> : null;
}

function App() {
  return (
    <>
      <Switch>
        <Route path="/onboarding" component={Onboarding} />
        <Route path="/">
          <PrivateRoute component={Home} />
        </Route>
        <Route path="/log">
          <PrivateRoute component={LogPage} />
        </Route>
        <Route path="/milestones">
          <PrivateRoute component={MilestonesPage} />
        </Route>
        <Route path="/profile">
          <PrivateRoute component={ProfilePage} />
        </Route>
        <Route component={NotFound} />
      </Switch>
      <Toaster />
    </>
  );
}

export default App;
