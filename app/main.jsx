import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ImageSelectionPage } from "./image-picker/imagePicker";

import "./app.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ImageSelectionPage />
  </StrictMode>
);
