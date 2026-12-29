import { Box, Skeleton } from "@mui/material";
import WidgetWrapper from "../../components/WidgetWrapper";

// The shape of a post while the feed loads
const PostSkeleton = () => (
  <WidgetWrapper aria-hidden="true" sx={{ "&&": { padding: 0 } }}>
    <Skeleton
      variant="rectangular"
      sx={{
        height: "auto",
        aspectRatio: { xs: "4 / 3", sm: "16 / 10" },
        borderRadius: "24px 24px 0 0",
      }}
    />
    <Box padding="16px 22px 26px">
      <Box display="flex" alignItems="center" gap="12px" mb="18px">
        <Skeleton variant="circular" width={58} height={58} />
        <div>
          <Skeleton variant="rounded" width={140} height={16} />
          <Skeleton
            variant="rounded"
            width={100}
            height={12}
            sx={{ mt: "8px" }}
          />
        </div>
      </Box>
      <Skeleton variant="rounded" width="85%" height={18} />
    </Box>
  </WidgetWrapper>
);

export default PostSkeleton;
