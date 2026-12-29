import { Typography } from "@mui/material";
import WidgetWrapper from "../../components/WidgetWrapper";
import { API_URL } from "../../config";

const AdvertWidget = () => {
  return (
    <WidgetWrapper>
      <Typography variant="h2">Sponsored</Typography>
      <img
        width="100%"
        height="auto"
        alt="Pink skincare bottles and tubes"
        src={`${API_URL}/assets/info4.jpeg`}
        style={{ borderRadius: 16, margin: "8px 0 12px" }}
      />
      <Typography fontWeight={600}>MikaCosmetics</Typography>
      <Typography variant="body2" color="text.secondary">
        Your pathway to stunning and immaculate beauty.
      </Typography>
    </WidgetWrapper>
  );
};

export default AdvertWidget;
