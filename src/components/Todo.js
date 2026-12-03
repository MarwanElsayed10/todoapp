import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/GridLegacy";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Zoom from "@mui/material/Zoom";

// Icons
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ModeEditOutlineRoundedIcon from "@mui/icons-material/ModeEditOutlineRounded";
import DeleteForeverRoundedIcon from "@mui/icons-material/DeleteForeverRounded";

export default function Todo({
  todo,
  handleCheckClick,
  handleDeleteClick,
  handleUpdateTodo,
  setUpdatedEditTodo,
}) {
  // handlers
  function handleDeleteOpenDialog() {
    handleDeleteClick(todo);
  }
  function handleUpdateOpenDialog() {
    handleUpdateTodo(todo);
    setUpdatedEditTodo({ title: todo.title, details: todo.details });
  }

  return (
    <>
      <CardContent
        className="TodoStyle"
        sx={{
          bgcolor: todo.isCompleted ? "success.main" : "primary.main",
          textDecoration: todo.isCompleted ? "line-through" : "none",
          color: "white",
          marginBottom: "7px",
        }}
      >
        <Grid
          container
          spacing={0.5}
          style={{ margin: "2px" }}
          xs={10}
          md={12}
          sm={12}
        >
          <Grid
            xs={6}
            md={8}
            sm={8}
            style={{
              textAlign: "left",
              color: "white",
              overflowWrap: "anywhere",
            }}
          >
            <Typography variant="h4">{todo.title}</Typography>
            <Typography variant="h8">{todo.details}</Typography>
          </Grid>
          <Grid xs={4} md={4} sm={4} spacing={2}>
            <Typography
              display={"flex"}
              justifyContent={"space-between"}
              alignItems={"center"}
              style={{}}
            >
              <Tooltip
                title="Check whether the task is done or not done yet"
                arrow
                slots={{
                  transition: Zoom,
                }}
              >
                <span>
                  <IconButton
                    className="iconButton"
                    size="large"
                    onClick={() => {
                      handleCheckClick(todo.id);
                    }}
                    style={{
                      border: todo.isCompleted
                        ? "2px solid #ffffffc4"
                        : "2px solid #05b72cff",
                      background: todo.isCompleted ? "#05b72cff" : "#ffffffc4",
                      color: todo.isCompleted ? "#ffffffc4" : "#05b72cff",
                    }}
                  >
                    <CheckCircleRoundedIcon className="iconButtonStyle" />
                  </IconButton>
                </span>
              </Tooltip>
              <Tooltip
                title="Update or Edit This Task Details"
                arrow
                slots={{
                  transition: Zoom,
                }}
              >
                <span>
                  <IconButton
                    className="iconButton"
                    size="large"
                    onClick={handleUpdateOpenDialog}
                    style={{
                      border: "2px solid #028ab0ff",
                      background: "#ffffffc4",
                      color: "#00baedff",
                    }}
                  >
                    <ModeEditOutlineRoundedIcon className="iconButtonStyle" />
                  </IconButton>
                </span>
              </Tooltip>
              <Tooltip
                title="Delete This Task !"
                arrow
                slots={{
                  transition: Zoom,
                }}
              >
                <span>
                  <IconButton
                    className="iconButton"
                    size="large"
                    onClick={handleDeleteOpenDialog}
                    style={{
                      border: "2px solid red",
                      background: "#ffffffc4",
                      color: "red",
                    }}
                  >
                    <DeleteForeverRoundedIcon className="iconButtonStyle" />
                  </IconButton>
                </span>
              </Tooltip>
            </Typography>
          </Grid>
        </Grid>
      </CardContent>
    </>
  );
}
