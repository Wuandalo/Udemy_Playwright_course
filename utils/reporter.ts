import { Reporter } from "@playwright/test/reporter";
import * as fs from 'fs'

class MyReporter implements Reporter{
    onBegin(config, suite){
        console.log(`Execution of ${suite.allTests().length} tests`)
    }

    onEnd(result) {
        console.log(`Execution finished with status of ${result.status}`)
    }

    onTestBegin(test) {
        console.log(`Execution of ${test.title} started.`)
    }

    onTestEnd(test, result) {
        const data = {
            test: test.title,
            status: result.status,
            executionOnTime: result.duration,
            errors: result.errors,
        };
        const dataToString = JSON.stringify(data,null,2)
        console.log(dataToString)
        fs.appendFile("test-result.json",dataToString+'\n\n', (err) => {
            if (err) {
                console.error('Erro ao adicionar conteúdo ao arquivo:', err);
            } else {
                console.log('Conteúdo adicionado com sucesso!');
            }
        });
    }
}

export default MyReporter;