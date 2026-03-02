function calcularIMC() {
            // 1. Obter os elementos do DOM
            const pesoInput = document.getElementById('peso');
            const alturaInput = document.getElementById('altura');
            const resultadoP = document.getElementById('resultado-imc');
            const classificacaoP = document.getElementById('classificacao-imc');

            // 2. Pegar os valores e converter para número
            const peso = parseFloat(pesoInput.value);
            const altura = parseFloat(alturaInput.value);

            // 3. Validar os inputs
            if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
                resultadoP.textContent = 'Por favor, insira valores válidos.';
                classificacaoP.textContent = '';
                return;
            }

            // 4. Calcular o IMC
            const imc = peso / (altura * altura);
            resultadoP.textContent = `Seu IMC é: ${imc.toFixed(2)}`;

            // 5. Determinar e exibir a classificação
            let classificacao = '';
            if (imc < 18.5) {
                classificacao = 'Abaixo do peso';
            } else if (imc < 25) {
                classificacao = 'Peso normal';
            } else if (imc < 30) {
                classificacao = 'Sobrepeso';
            } else if (imc < 35) {
                classificacao = 'Obesidade Grau I';
            } else if (imc < 40) {
                classificacao = 'Obesidade Grau II';
            } else {
                classificacao = 'Obesidade Grau III (Mórbida)';
            }
            classificacaoP.textContent = `Classificação: ${classificacao}`;
        }