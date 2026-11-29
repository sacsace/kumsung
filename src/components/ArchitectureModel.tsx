"use client";

import { useRef, useState, type PointerEvent } from "react";
import styles from "./HomePage.module.css";

type Point = [number, number, number];
export type ArchitectureView = "model" | "plan" | "elevation";

const volumes = [
  { x: -112, y: -65, w: 224, d: 130, h: 5 },
  { x: -92, y: -44, w: 61, d: 86, h: 29 },
  { x: -27, y: -44, w: 66, d: 86, h: 49 },
  { x: 43, y: -44, w: 49, d: 33, h: 2 },
];

const labels = {
  ko: {
    title: "건축 모델 탐색", model: "입체도", plan: "평면도", elevation: "입면도",
    hint: "모형을 드래그하거나 회전 버튼을 사용하세요.", left: "왼쪽으로 회전", right: "오른쪽으로 회전",
    note: "설계 개념도 · 축척 없음",
    zones: ["진입 및 작업실", "전시 공간", "중정"],
    descriptions: ["진입부와 작업 공간을 한쪽에 두어 방문 동선과 업무 동선을 나눕니다.", "중앙 전시 공간은 높은 층고로 개방감을 확보합니다.", "중정은 외부 공간을 건물 안으로 끌어들여 빛과 시야를 확보합니다."],
  },
  en: {
    title: "Explore the architectural model", model: "Model", plan: "Plan", elevation: "Elevation",
    hint: "Drag the model or use the rotation buttons.", left: "Rotate left", right: "Rotate right",
    note: "Concept drawing · Not to scale",
    zones: ["Entry and studio", "Exhibition hall", "Courtyard"],
    descriptions: ["The entrance and studio sit at one end, separating visitor and working routes.", "A taller central hall opens up the exhibition space.", "An open courtyard brings daylight and views into the building."],
  },
};

function Drawing({ angle, view, selected, onSelect }: {
  angle: number;
  view: ArchitectureView;
  selected: number;
  onSelect: (zone: number) => void;
}) {
  const yaw = (view === "model" ? angle : 0) * Math.PI / 180;
  const tilt = view === "model" ? 0.64 : view === "plan" ? Math.PI / 2 : 0;
  const project = ([x, y, z]: Point) => {
    const depth = x * Math.sin(yaw) + y * Math.cos(yaw);
    return [320 + (x * Math.cos(yaw) - y * Math.sin(yaw)) * 1.95, 178 + (depth * Math.sin(tilt) - z * Math.cos(tilt)) * 1.95, depth];
  };
  const points = (corners: Point[]) => corners.map((point) => project(point).slice(0, 2).join(",")).join(" ");

  const base = points([[-125, -80, 0], [125, -80, 0], [125, 80, 0], [-125, 80, 0]]);
  const faces = volumes.flatMap(({ x, y, w, d, h }, index) => {
    const a: Point = [x, y, 0], b: Point = [x + w, y, 0], c: Point = [x + w, y + d, 0], e: Point = [x, y + d, 0];
    const top = ([px, py]: Point): Point => [px, py, h];
    const polygons = [[a,b,top(b),top(a)],[b,c,top(c),top(b)],[c,e,top(e),top(c)],[e,a,top(a),top(e)],[top(a),top(b),top(c),top(e)]];
    const visible = view === "plan" ? [4] : view === "elevation" ? [0] : [Math.cos(yaw) >= 0 ? 2 : 0, Math.sin(yaw) >= 0 ? 1 : 3, 4];
    return visible.map((face) => ({
      key: index * 5 + face,
      index,
      face,
      points: points(polygons[face]),
      depth: polygons[face].reduce((total, point) => total + project(point)[2], 0) / 4,
    }));
  }).sort((left, right) => Number(left.index > 0) - Number(right.index > 0) || left.depth - right.depth);

  return (
    <svg className={styles.modelDrawing} viewBox="0 0 640 340" aria-hidden="true">
      <polygon className={styles.modelSite} points={base} />
      {faces.map((face) => {
        const selectable = view === "plan" && face.index > 0;
        return (
          <polygon
            key={face.key}
            points={face.points}
            className={styles.modelFace}
            data-roof={face.face === 4}
            data-selected={face.index === selected + 1}
            data-selectable={selectable}
            onClick={selectable ? () => onSelect(face.index - 1) : undefined}
          />
        );
      })}
      {view === "plan" && (
        <polyline className={styles.modelRoute} points={points([[-65, 66, 0], [-65, 13, 0], [67, 13, 0], [67, -27, 0]])} />
      )}
    </svg>
  );
}

export function ArchitectureModel({ locale, view, onViewChange }: {
  locale: "ko" | "en";
  view: ArchitectureView;
  onViewChange: (view: ArchitectureView) => void;
}) {
  const text = labels[locale];
  const [angle, setAngle] = useState(-31);
  const [selected, setSelected] = useState(1);
  const pointer = useRef<number | null>(null);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (pointer.current === null || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const distance = event.clientX - pointer.current;
    pointer.current = event.clientX;
    setAngle((current) => (current + distance * 0.6) % 360);
  }

  return (
    <section className={styles.viewer} aria-labelledby="model-title">
      <div className={styles.viewerHead}>
        <h2 id="model-title">{text.title}</h2>
        <div role="group" aria-label={text.title} className={styles.viewControls}>
          {(["model", "plan", "elevation"] as const).map((mode) => (
            <button type="button" key={mode} onClick={() => onViewChange(mode)} aria-pressed={view === mode}>{text[mode]}</button>
          ))}
        </div>
      </div>
      <div className={styles.viewerGrid}>
        <div className={styles.modelStage} data-rotatable={view === "model"}
          onPointerDown={(event) => {
            if (view !== "model" || event.button !== 0) return;
            pointer.current = event.clientX;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={move}
          onLostPointerCapture={() => { pointer.current = null; }}
        >
          <div key={view} className={styles.modelView}>
            <Drawing angle={angle} view={view} selected={selected} onSelect={setSelected} />
          </div>
        </div>
        <div className={styles.modelSidebar}>
          <div className={styles.zoneControls}>
            {text.zones.map((zone, index) => (
              <button type="button" key={zone} onClick={() => setSelected(index)} aria-pressed={selected === index}>{zone}</button>
            ))}
          </div>
          <p aria-live="polite">{text.descriptions[selected]}</p>
        </div>
      </div>
      <div className={styles.modelFooter}>
        <span>{text.note}</span>
        {view === "model" && (
          <div className={styles.rotationControls} onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            setAngle((current) => current + (event.key === "ArrowLeft" ? -15 : 15));
          }}>
            <span>{text.hint}</span>
            <button type="button" aria-label={text.left} onClick={() => setAngle((current) => current - 15)}>←</button>
            <button type="button" aria-label={text.right} onClick={() => setAngle((current) => current + 15)}>→</button>
          </div>
        )}
      </div>
    </section>
  );
}
