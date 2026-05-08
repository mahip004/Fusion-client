import React from "react";
import { useMantineTheme } from "@mantine/core";
import { useDispatch } from "react-redux";
import SectionNavigation from "../components/common/SectionNavigation";
import CustomBreadcrumbs from "../../../components/Breadcrumbs";
import { setActiveTab_, setCurrentModule } from "../../../redux/moduleslice";
import "../styles/filetracking.css";

export default function FiletrackingPage() {
  const theme = useMantineTheme();
  const dispatch = useDispatch();

  dispatch(setCurrentModule("File Tracking"));
  dispatch(setActiveTab_("Compose File"));
  return (
    <>
      <CustomBreadcrumbs />
      <div className="filetracking-layout">
        <div
          className="filetracking-main"
          style={{ marginRight: theme.spacing.md }}
        >
          <SectionNavigation />
        </div>
      </div>
    </>
  );
}
