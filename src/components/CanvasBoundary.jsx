import React from "react";

// A 3D scene that fails (WebGL blocked, crashed or out of contexts) must only
// remove itself. Without this, React unmounts the whole page and it goes blank.
class CanvasBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback ?? null : this.props.children;
  }
}

export default CanvasBoundary;
