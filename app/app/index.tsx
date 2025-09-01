import Loading from "@/components/Loading";
import { useAuth } from "@/context/AuthContext";
import { Redirect } from "expo-router";
import React from "react";

const index = () => {
  const { user, token, loading } = useAuth();

  if (loading) {
    return <Loading />;
  }

  if (user?.role == "admin" && token) {
    return <Redirect href="/(admin)" />;
  } else if (user?.role == "viewer" && token) {
    return <Redirect href="/(viewer)" />;
  } else {
    return <Redirect href="/(auth)/Login" />;
  }
};

export default index;
