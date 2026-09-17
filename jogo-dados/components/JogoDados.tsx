"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function JogoDado() {
  const [jogadorAtual, setJogadorAtual] = useState(1);
  const [rodadaAtual, setRodadaAtual] = useState(1);
  const [fimDeJogo, setFimDeJogo] = useState(false);

  const [dado1Jogador1, setDado1Jogador1] = useState(0);
  const [dado2Jogador1, setDado2Jogador1] = useState(0);

  const [dado1Jogador2, setDado1Jogador2] = useState(0);
  const [dado2Jogador2, setDado2Jogador2] = useState(0);

  // Placar: quantas rodadas cada jogador já venceu
  const [vitoriasJogador1, setVitoriasJogador1] = useState(0);
  const [vitoriasJogador2, setVitoriasJogador2] = useState(0);

  // Texto que mostra o resultado da rodada (ou o resultado final)
  const [mensagem, setMensagem] = useState("Jogador 1, jogue os dados!");

  function sortearDado() {
    const numeroSorteado = Math.floor(Math.random() * 6) + 1;
    return numeroSorteado;
  }

  function handleClickJogarDados1() {
    const valorDado1 = sortearDado();
    const valorDado2 = sortearDado();

    setDado1Jogador1(valorDado1);
    setDado2Jogador1(valorDado2);

    setJogadorAtual(2);
    setMensagem("Jogador 2, jogue os dados!");
  }

  function handleClickJogarDados2() {
    const valorDado1 = sortearDado();
    const valorDado2 = sortearDado();

    setDado1Jogador2(valorDado1);
    setDado2Jogador2(valorDado2);

    // Soma do jogador 1 (dados já sorteados antes)
    const somaJogador1 = dado1Jogador1 + dado2Jogador1;

    // Soma do jogador 2 (dados que acabamos de sortear agora)
    const somaJogador2 = valorDado1 + valorDado2;

    let resultadoDaRodada = "";
    let novasVitorias1 = vitoriasJogador1;
    let novasVitorias2 = vitoriasJogador2;

    if (somaJogador1 > somaJogador2) {
      resultadoDaRodada = "Jogador 1 venceu a rodada!";
      novasVitorias1 = vitoriasJogador1 + 1;
    } else if (somaJogador2 > somaJogador1) {
      resultadoDaRodada = "Jogador 2 venceu a rodada!";
      novasVitorias2 = vitoriasJogador2 + 1;
    } else {
      resultadoDaRodada = "Empate na rodada!";
    }

    setVitoriasJogador1(novasVitorias1);
    setVitoriasJogador2(novasVitorias2);

    setJogadorAtual(1);

    if (rodadaAtual === 5) {
      // Última rodada: decide o resultado da partida
      if (novasVitorias1 > novasVitorias2) {
        resultadoDaRodada = "Jogador 1 venceu a partida!";
      } else if (novasVitorias2 > novasVitorias1) {
        resultadoDaRodada = "Jogador 2 venceu a partida!";
      } else {
        resultadoDaRodada = "Empate geral!";
      }
      setJogadorAtual(0);
      setFimDeJogo(true);
    } else {
      setRodadaAtual(rodadaAtual + 1);
    }

    setMensagem(resultadoDaRodada);
  }

  function handleClickJogarNovamente() {
    setJogadorAtual(1);
    setRodadaAtual(1);
    setFimDeJogo(false);
    setDado1Jogador1(0);
    setDado2Jogador1(0);
    setDado1Jogador2(0);
    setDado2Jogador2(0);
    setVitoriasJogador1(0);
    setVitoriasJogador2(0);
    setMensagem("Jogador 1, jogue os dados!");
  }

  return (
    <>
      <h1>Jogo de Dados</h1>
      <h2>{fimDeJogo ? "Resultado Final" : `Rodada Atual = ${rodadaAtual}`}</h2>
      <hr />

      <div>
        <h3>Jogador 1 (Vitórias: {vitoriasJogador1})</h3>
        <div style={{ display: "flex", gap: 8 }}>
          {dado1Jogador1 === 0 ? (
            <div style={{ width: 60, height: 60, border: "2px solid gray" }}></div>
          ) : (
            <Image
              src={"/dados/" + dado1Jogador1 + ".png"}
              alt={"Dado valor " + dado1Jogador1}
              width={60}
              height={60}
            />
          )}

          {dado2Jogador1 === 0 ? (
            <div style={{ width: 60, height: 60, border: "2px solid gray" }}></div>
          ) : (
            <Image
              src={"/dados/" + dado2Jogador1 + ".png"}
              alt={"Dado valor " + dado2Jogador1}
              width={60}
              height={60}
            />
          )}
        </div>
        <button onClick={handleClickJogarDados1} disabled={jogadorAtual !== 1}>
          Jogar Dados 1
        </button>
      </div>

      <div>
        <h3>Jogador 2 (Vitórias: {vitoriasJogador2})</h3>
        <div style={{ display: "flex", gap: 8 }}>
          {dado1Jogador2 === 0 ? (
            <div style={{ width: 60, height: 60, border: "2px solid gray" }}></div>
          ) : (
            <Image
              src={"/dados/" + dado1Jogador2 + ".png"}
              alt={"Dado valor " + dado1Jogador2}
              width={60}
              height={60}
            />
          )}

          {dado2Jogador2 === 0 ? (
            <div style={{ width: 60, height: 60, border: "2px solid gray" }}></div>
          ) : (
            <Image
              src={"/dados/" + dado2Jogador2 + ".png"}
              alt={"Dado valor " + dado2Jogador2}
              width={60}
              height={60}
            />
          )}
        </div>
        <button onClick={handleClickJogarDados2} disabled={jogadorAtual !== 2}>
          Jogar Dados 2
        </button>
      </div>

      <h3>{mensagem}</h3>

      {fimDeJogo ? (
        <button onClick={handleClickJogarNovamente}>Jogar Novamente</button>
      ) : null}
    </>
  );
}