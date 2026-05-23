import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [step, setStep] = useState("home");
  const [careType, setCareType] = useState("");
  const [patchLocation, setPatchLocation] = useState("");
  const [status, setStatus] = useState("normal");
  const [connected, setConnected] = useState(false);

  const statusData = {
    normal: {
      temp: "36.5°C",
      activity: "정상",
      hydration: "정상",
      sleep: "안정",
      score: 92,
      message: "현재 안정적인 상태입니다.",
    },
    warning: {
      temp: "37.4°C",
      activity: "저하",
      hydration: "주의",
      sleep: "불안정",
      score: 71,
      message:
        "최근 체온 상승과 활동량 저하가 감지되었습니다. 수분 보충을 권장합니다.",
    },
    danger: {
      temp: "38.1°C",
      activity: "급감",
      hydration: "부족",
      sleep: "이상 패턴",
      score: 48,
      message:
        "이상 징후가 감지되었습니다. 보호자 확인 및 빠른 상태 점검이 필요합니다.",
    },
  };

  useEffect(() => {
    if (step === "connect") {
      const timer = setTimeout(() => {
        setConnected(true);
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="app">
      {step === "home" && (
        <div className="screen">
          <h1 className="logo">Patch Ping</h1>
          <p className="subtitle">
            가족의 작은 신호를 놓치지 않겠습니다.
          </p>

          <div className="card-group">
            <button
              className="care-card"
              onClick={() => {
                setCareType("Kids Care");
                setStep("patch");
              }}
            >
              👶 Kids Care
            </button>

            <button
              className="care-card"
              onClick={() => {
                setCareType("Senior Care");
                setStep("patch");
              }}
            >
              👵 Senior Care
            </button>

            <button
              className="care-card"
              onClick={() => {
                setCareType("Family Care");
                setStep("patch");
              }}
            >
              👨‍👩‍👧 Family Care
            </button>
          </div>
        </div>
      )}

      {step === "patch" && (
        <div className="screen">
          <h2>{careType}</h2>
          <p>패치 부착 위치를 선택하세요.</p>

          <div className="card-group">
            {["팔", "겨드랑이", "귀 뒤"].map((location) => (
              <button
                key={location}
                className="care-card"
                onClick={() => {
                  setPatchLocation(location);
                  setStep("connect");
                }}
              >
                {location}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "connect" && (
        <div className="screen">
          <div className="patch-animation"></div>

          {!connected ? (
            <>
              <h2>Patch Ping 연결 중...</h2>
              <p>{patchLocation} 패치 상태 확인 중</p>
            </>
          ) : (
            <>
              <h2>연결 완료</h2>
              <p>실시간 건강 모니터링이 시작되었습니다.</p>

              <button
                className="primary-btn"
                onClick={() => setStep("dashboard")}
              >
                대시보드 보기
              </button>
            </>
          )}
        </div>
      )}

      {step === "dashboard" && (
        <div className="screen">
          <div className="dashboard-header">
            <h2>오늘의 컨디션</h2>
            <div className="score-circle">
              {statusData[status].score}
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="info-card">
              <h3>체온</h3>
              <p>{statusData[status].temp}</p>
            </div>

            <div className="info-card">
              <h3>활동량</h3>
              <p>{statusData[status].activity}</p>
            </div>

            <div className="info-card">
              <h3>수분 상태</h3>
              <p>{statusData[status].hydration}</p>
            </div>

            <div className="info-card">
              <h3>수면 패턴</h3>
              <p>{statusData[status].sleep}</p>
            </div>
          </div>

          <div className="status-buttons">
            <button onClick={() => setStatus("normal")}>정상</button>
            <button onClick={() => setStatus("warning")}>주의</button>
            <button onClick={() => setStatus("danger")}>경고</button>
          </div>

          <div className="ai-guide">
            <h3>AI 행동 가이드</h3>
            <p>{statusData[status].message}</p>
          </div>
        </div>
      )}
    </div>
  );
}