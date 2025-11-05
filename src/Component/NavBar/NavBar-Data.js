import React from "react";

import AddHomeIcon from "@mui/icons-material/AddHome";
import DatasetIcon from "@mui/icons-material/Dataset";
import ConstructionIcon from "@mui/icons-material/Construction";
import LogoutIcon from "@mui/icons-material/Logout";

export const NavBarData = [
  {
    title: "Home",
    icon: <AddHomeIcon />,
    link: "/home",
  },
  {
    title: "Vision",
    icon: <DatasetIcon />,
    link: "/Assets",
  },
  {
    title: "Review",
    icon: <ConstructionIcon />,
    link: "/Tickets",
  },
  {
    title: "About U",
    icon: <LogoutIcon />,
    link: "/Logout",
  },
];
