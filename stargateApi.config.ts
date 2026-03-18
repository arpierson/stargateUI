import { GeneratorConfig } from 'ng-openapi';

const config: GeneratorConfig = {
  input: 'http://localhost:5204/swagger/v1/swagger.json', 
  output: './src/app/stargateApi',
  clientName: 'StargateApi',
  options: {
    dateType: 'Date',
    enumStyle: 'enum',
  },
};

export default config;
