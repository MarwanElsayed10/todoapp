import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import Grid from "@mui/material/GridLegacy";
import Input from "@mui/material/Input";
import { green } from "@mui/material/colors";
import { v4 as uniqueId } from "uuid";
import { useState, useEffect, useMemo, useContext } from "react";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Zoom from "@mui/material/Zoom";

// Icons
import AddTaskIcon from "@mui/icons-material/AddTask";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import TaskIcon from "@mui/icons-material/Task";

// SnakeBar
import { SnakeBarContext } from "../contexts/SnakeBarContext";

// TodoS
import Todo from "./Todo";

// Dialog
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

const init = [
  {
    id: uniqueId(),
    title: "title 1",
    details: "details 1",
    isCompleted: false,
  },
  {
    id: uniqueId(),
    title: "title 2",
    details: "details 2",
    isCompleted: false,
  },
  {
    id: uniqueId(),
    title: "title 3",
    details: "details 3",
    isCompleted: false,
  },
];

export default function TodoList() {
  const { showHideToast } = useContext(SnakeBarContext);

  const [todos, setTodos] = useState(init);
  const [titleInput, setTitleInput] = useState("");
  const [updateEditTodo, setUpdatedEditTodo] = useState({
    title: todos.title,
    details: todos.details,
  });
  const [addTaskDialog, setAddTaskDialog] = useState(false);
  const [displayType, setDisplayType] = useState("all");
  const [startupTitle, setStartupTitle] = useState(
    "The List is Empty ! Try Add a new Task"
  );
  // Dialogs
  const [dialogTodo, setDialogTodo] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openUpdateDialog, setOpenUpdateDialog] = useState(false);

  // done and undone display
  const done = useMemo(() => {
    return todos.filter((t) => {
      return t.isCompleted;
    });
  }, [todos]);
  const notDone = useMemo(() => {
    return todos.filter((t) => {
      return !t.isCompleted;
    });
  }, [todos]);

  let displayedType = [];

  if (displayType === "done") {
    displayedType = done;
  } else if (displayType === "notDone") {
    displayedType = notDone;
  } else if (displayType === "all") {
    displayedType = todos;
  }

  const showTodos = displayedType.map((t) => {
    return (
      <Todo
        key={t.id}
        todo={t}
        handleCheckClick={handleCheckClick}
        handleDeleteClick={handleDeleteOpenDialog}
        handleUpdateTodo={handleUpdateOpenDialog}
        setUpdatedEditTodo={setUpdatedEditTodo}
      />
    );
  });
  useEffect(() => {
    if (localStorage.getItem("todos") !== null) {
      setTodos(JSON.parse(localStorage.getItem("todos")));
    } else {
      setTodos(init);
    }
  }, []);
  useEffect(() => {
    handleStartupTitle();
  }, [handleStartupTitle]);

  // handlers
  function handleCheckClick(todoId) {
    const updatedTodo = todos.map((t) => {
      if (t.id === todoId) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updatedTodo);
    localStorage.setItem("todos", JSON.stringify(updatedTodo));
    updatedTodo.map((t) => {
      if (t.id === todoId && t.isCompleted) {
        return showHideToast("Task Checked");
      } else if (t.id === todoId && !t.isCompleted) {
        return showHideToast("Task Unchecked");
      }
      return null;
    });
  }
  function handleAddClick() {
    const newTodo = {
      id: uniqueId(),
      title: titleInput,
      details: "",
      isCompleted: false,
    };
    const updatedTodo = [...todos, newTodo];
    setTodos(updatedTodo);
    localStorage.setItem("todos", JSON.stringify(updatedTodo));
    setTitleInput("");
    handleOpenAddTaskDialog();
  }
  function handleDeleteTodo(todoId) {
    const updatedTodo = todos.filter((t) => {
      if (t.id === todoId) {
        return false;
      } else {
        return true;
      }
    });
    setTodos(updatedTodo);
    localStorage.setItem("todos", JSON.stringify(updatedTodo));
    handleDeleteCloseDialog();
    showHideToast("Task Was Deleted Successfully");
  }
  function handleUpdateTodo(todoId, updateEditTodo) {
    const updatedTodo = todos.map((t) => {
      if (t.id === todoId) {
        return {
          ...t,
          title: updateEditTodo.title,
          details: updateEditTodo.details,
        };
      } else {
        return t;
      }
    });
    setTodos(updatedTodo);
    localStorage.setItem("todos", JSON.stringify(updatedTodo));
    showHideToast("Task Is Updated Now");
  }
  function handleOpenAddTaskDialog() {
    setAddTaskDialog(true);
  }
  function handleCloseAddTaskDialog() {
    setAddTaskDialog(false);
  }
  function handleDisplay(e) {
    setDisplayType(e.target.value);
  }
  function handleStartupTitle() {
    if (displayType === "notDone" && displayedType.length === 0) {
      return setStartupTitle(
        "The Not Done List is Empty !\n Try to Navigate The All Task List Or Add new Task"
      );
    } else if (displayType === "done" && displayedType.length === 0) {
      return setStartupTitle(
        "The Done List Is Empty !\nTry to Navigate The All Tasks List Or Add new Task"
      );
    } else if (displayType === "all" && displayedType.length === 0) {
      return setStartupTitle("The List is Empty !\n Try Add a new Task");
    }
  }
  function handleDeleteCloseDialog() {
    setOpenDeleteDialog(false);
  }
  function handleDeleteOpenDialog(todo) {
    setDialogTodo(todo);
    setOpenDeleteDialog(true);
  }
  function handleUpdateOpenDialog(todo) {
    setDialogTodo(todo);
    setOpenUpdateDialog(true);
  }
  function handleUpdateCloseDialog() {
    setOpenUpdateDialog(false);
  }
  return (
    // Add Task dialog
    <>
      {/* Adding new Task Dialog */}
      <Dialog
        open={addTaskDialog}
        onClose={handleCloseAddTaskDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">New Task info</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Task was added successfully{" "}
            <CheckCircleIcon sx={{ color: green[500] }} />
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={handleCloseAddTaskDialog}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
      {/* Delete Dialog */};
      <Dialog
        open={openDeleteDialog}
        onClose={handleDeleteCloseDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Confirm Deleting task</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            "Are you sure you want to delete this task forever?"
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={handleDeleteCloseDialog}>
            Close
          </Button>
          <Button
            variant="outlined"
            color="error"
            onClick={() => {
              handleDeleteTodo(dialogTodo.id);
            }}
          >
            Delete Forever
          </Button>
        </DialogActions>
      </Dialog>
      {/* Update Dialog */}
      <Dialog open={openUpdateDialog} onClose={handleUpdateCloseDialog}>
        <DialogTitle>Update Task Data</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Enter the Updated data about task title and task details <br /> Edit
            Text Fields To contain correct data.
          </DialogContentText>
          <TextField
            margin="dense"
            label="Task Title"
            fullWidth
            variant="standard"
            value={updateEditTodo.title}
            onChange={(e) => {
              setUpdatedEditTodo({ ...updateEditTodo, title: e.target.value });
            }}
          />
          <TextField
            margin="dense"
            label="Task Details"
            fullWidth
            variant="standard"
            value={updateEditTodo.details}
            onChange={(e) => {
              setUpdatedEditTodo({
                ...updateEditTodo,
                details: e.target.value,
              });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={handleUpdateCloseDialog}>
            Cancel
          </Button>
          <Button
            variant="outlined"
            onClick={() => {
              handleUpdateTodo(dialogTodo.id, updateEditTodo);
              handleUpdateCloseDialog();
            }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <Container maxWidth="md" className="container">
        <Card
          variant="outlined"
          style={{
            background: "rgb(209 212 215)",
            color: "rgb(2 2 2)",
            border: "3px solid #9b9898",
          }}
          sx={{ boxShadow: 5 }}
        >
          <CardContent>
            {/* header */}
            <Typography variant="h2">To-Do List</Typography>
            <Divider variant="middle" />
            <ToggleButtonGroup
              variant="outlined"
              aria-label="Basic button group"
              size="small"
              value={displayType}
              onChange={handleDisplay}
              color="primary"
              style={{
                marginTop: "15px",
                marginBottom: "15px",
              }}
            >
              <Tooltip
                title="All Tasks List"
                arrow
                slots={{
                  transition: Zoom,
                }}
              >
                <span>
                  <ToggleButton
                    value="all"
                    disabled={displayType === "all"}
                    style={{
                      border:
                        displayType === "all"
                          ? "2px solid #00baedff"
                          : "1px solid #a19e9eff",
                    }}
                  >
                    All
                  </ToggleButton>
                </span>
              </Tooltip>
              <Tooltip
                title="Done Tasks List"
                arrow
                slots={{
                  transition: Zoom,
                }}
              >
                <span>
                  <ToggleButton
                    value="done"
                    disabled={displayType === "done"}
                    style={{
                      border:
                        displayType === "done"
                          ? "2px solid #00baedff"
                          : "1px solid #a19e9eff",
                    }}
                  >
                    Done
                  </ToggleButton>
                </span>
              </Tooltip>
              <Tooltip
                title="UnDone Tasks List"
                arrow
                slots={{
                  transition: Zoom,
                }}
              >
                <span>
                  <ToggleButton
                    value="notDone"
                    disabled={displayType === "notDone"}
                    style={{
                      border:
                        displayType === "notDone"
                          ? "2px solid #00baedff"
                          : "1px solid #a19e9eff",
                    }}
                  >
                    Not done
                  </ToggleButton>
                </span>
              </Tooltip>
            </ToggleButtonGroup>
            {/* TodoS */}
            <h1
              style={{
                display: displayedType.length === 0 ? "block" : "none",
                marginBottom: "35px",
                whiteSpace: "pre-line",
                padding: "2%",
                backgroundColor: "#00baedff",
                border: "3px solid #028ab0ff",
                color: "white",
              }}
            >
              {startupTitle}
            </h1>
            <div
              style={{
                maxHeight: "50vh",
                overflow: "hidden auto",
              }}
            >
              {showTodos}
            </div>
            {/* Add Todo */}
            <Divider variant="middle" style={{ marginTop: "8px" }} />
            <Tooltip
              title="This section helps you to add a new task to the task list"
              arrow
              slots={{
                transition: Zoom,
              }}
            >
              <span>
                <h3
                  style={{
                    padding: "10px",
                    color: "white",
                    backgroundColor: "#157ceaeb",
                  }}
                >
                  <TaskIcon
                    style={{ marginRight: "5px", verticalAlign: "top" }}
                  />
                  Adding new Task
                  <TaskIcon
                    style={{ marginLeft: "5px", verticalAlign: "top" }}
                  />
                </h3>
              </span>
            </Tooltip>
            <Grid container marginTop={"10px"}>
              <Grid
                xs={7}
                style={{
                  color: "white",
                  overflowWrap: "anywhere",
                }}
              >
                <Tooltip
                  title="Task details are filled in here then press 'Add Task' button to add it to the list"
                  arrow
                  slots={{
                    transition: Zoom,
                  }}
                >
                  <span>
                    <Input
                      placeholder={" Enter a new Task here !!"}
                      disableUnderline={true}
                      fullWidth={true}
                      multiline={true}
                      value={titleInput}
                      onChange={(e) => {
                        setTitleInput(e.target.value);
                      }}
                      style={{
                        border: "2px solid #157ceaeb",
                        paddingLeft: "5px",
                      }}
                    ></Input>
                  </span>
                </Tooltip>
              </Grid>
              <Grid xs={5}>
                <Tooltip
                  title="This button is disabled as long as no data is filled ... fill your task data then press this button"
                  arrow
                  slots={{
                    transition: Zoom,
                  }}
                >
                  <span>
                    <Button
                      variant="contained"
                      fullWidth={true}
                      disabled={titleInput.trim() === ""}
                      color="secondary"
                      className="addButton"
                      onClick={() => {
                        handleAddClick();
                      }}
                      style={{ marginLeft: "5px", color: "white" }}
                    >
                      <AddTaskIcon sx={{ marginRight: "5px" }} /> ADD TASK
                    </Button>
                  </span>
                </Tooltip>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
