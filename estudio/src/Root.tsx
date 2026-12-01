import { Composition } from "remotion";
import { calcularLeccion, Leccion } from "./Leccion";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Leccion"
        component={Leccion}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ episodio: "s01e01-hello-my-name-is" }}
        calculateMetadata={calcularLeccion}
      />
      <Composition
        id="LeccionVertical"
        component={Leccion}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ episodio: "s00e00-piloto" }}
        calculateMetadata={calcularLeccion}
      />
    </>
  );
};
