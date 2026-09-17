import Image from "next/image";

export default function Dado(props: { valor: number }) {
  const valor = props.valor;

  // Se ainda não foi jogado, valor vai ser 0, e mostramos um quadrado vazio
  if (valor === 0) {
    return <div style={{ width: 60, height: 60, border: "2px solid gray" }}></div>;
  }

  // Se já tem um valor (1 a 6), mostramos a imagem correspondente
  return (
    <Image
      src={"/dados/" + valor + ".png"}
      alt={"Dado valor " + valor}
      width={60}
      height={60}
    />
  );
}