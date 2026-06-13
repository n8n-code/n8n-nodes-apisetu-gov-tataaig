import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovTataaigApi implements ICredentialType {
        name = 'N8nDevApisetuGovTataaigApi';

        displayName = 'Apisetu Gov Tataaig API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovTataaig/apisetu-gov-tataaig.svg', dark: 'file:../nodes/ApisetuGovTataaig/apisetu-gov-tataaig.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/tataaig/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/tataaig/v3',
                        description: 'The base URL of your Apisetu Gov Tataaig API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
