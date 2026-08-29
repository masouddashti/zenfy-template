"use client";
import { useEffect } from "react";
import ScrollProgress from "@/components/common/ScrollProgress";
import ThemeSwitch from "@/components/common/Theme";
import useWow from "@/hooks/useWow";

const ClientRuntime = () => {
  useWow();

  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <>
      <ScrollProgress />
      <ThemeSwitch />
    </>
  );
};

export default ClientRuntime;
