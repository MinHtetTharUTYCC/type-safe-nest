import { applyDecorators, Type } from "@nestjs/common"
import { ApiOkResponse, getSchemaPath } from "@nestjs/swagger"
import { ApiResponseDto } from "../response/api-response"

export const ApiTypeSafeResponse = <TModel extends Type<any>>(model: TModel, isArray: boolean = false) => {
    return applyDecorators(
        ApiOkResponse({
            schema: {
                allOf: [
                    { $ref: getSchemaPath(ApiResponseDto) },
                    {
                        properties: {
                            data: isArray
                                ? { type: 'array', items: { $ref: getSchemaPath(model), nullable: true } }
                                : { $ref: getSchemaPath(model), nullable: true },
                            ...(isArray && {
                                meta: {
                                    type: 'object',
                                    properties: {
                                        totalPages: { type: 'number' },
                                        totalItems: { type: 'number' },
                                        limit: { type: 'number' },
                                        page: { type: 'number' },
                                        hasNext: { type: 'boolean' },
                                    },
                                },
                            }),
                        },
                    },
                ],
            },
        }),
    )
}