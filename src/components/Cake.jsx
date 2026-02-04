import React from "react";
import { Text, PivotControls } from "@react-three/drei";

const Candle = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 0.25, 0]}>
      <cylinderGeometry args={[0.05, 0.05, 0.5, 12]} />
      <meshStandardMaterial color="#FF69B4" />
    </mesh>
    <mesh position={[0, 0.55, 0]}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshBasicMaterial color="#FFD700" />
      <pointLight distance={2} intensity={2} color="#FFA500" />
    </mesh>
  </group>
);

function Cake({ 
  customColor, tiers, standColor, 
  cakeName, nameColor, isLocked, fontSize, fontStyle, shape, 
  hasCandles
}) {
  const tierHeight = 2;
  const baseRadius = 3;
  const plateY = -0.95;
  const topY = plateY + (tiers * tierHeight);
  const topRadius = baseRadius - (tiers - 1) * 0.5;

  return (
    <group>
      {/* CAKE STAND */}
      <group position={[0, -1, 0]}>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[3.5, 3.5, 0.1, 64]} />
          <meshStandardMaterial color={standColor} metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.5, 1.5, 1, 32]} />
          <meshStandardMaterial color={standColor} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* TIERS */}
      {Array.from({ length: tiers }).map((_, i) => {
        const size = baseRadius - i * 0.5;
        const yPos = plateY + (i * tierHeight) + (tierHeight / 2);
        const boxWidth = size * 1.6;

        return (
          <mesh key={i} position={[0, yPos, 0]}>
            {shape === "round" ? (
              <cylinderGeometry args={[size, size, tierHeight, 32]} />
            ) : (
              <boxGeometry args={[boxWidth, tierHeight, boxWidth]} />
            )}
            <meshStandardMaterial color={customColor} roughness={0.3} />
          </mesh>
        );
      })}

      {/* CANDLES */}
      {hasCandles && Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const dist = shape === "round" ? topRadius * 0.6 : topRadius * 0.8;
        return <Candle key={i} position={[Math.cos(angle) * dist, topY, Math.sin(angle) * dist]} />;
      })}

      {/* CUSTOMIZABLE TEXT */}
      <PivotControls anchor={[0, 0, 0]} depthTest={false} scale={0.75} enabled={!isLocked}>
        <group position={[0, topY + 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <Text font={fontStyle} fontSize={fontSize} color={nameColor} textAlign="center" maxWidth={topRadius * 2}>
            {cakeName}
          </Text>
        </group>
      </PivotControls>
    </group>
  );
}

export default Cake;