import React from "react";

const VoiceToggle = ({ voiceOn, setVoiceOn }) => {
  return (
    <div className="voice-toggle">
      <label>
        <input
          type="checkbox"
          checked={voiceOn}
          onChange={() => setVoiceOn((prev) => !prev)}
        />
        Voice Output {voiceOn ? "On" : "Off"}
      </label>
    </div>
  );
};

export default VoiceToggle;
