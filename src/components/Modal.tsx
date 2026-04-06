import { Button, Dialog, Flex, Text, TextField } from "@radix-ui/themes";

export default function Modal() {
    
    return (
        <div>
            <Dialog.Root>
                <Dialog.Trigger>
                    <Button>+ Adicionar Novo Medicamento</Button>
                </Dialog.Trigger>

                <Dialog.Content maxWidth="450px">
                    <Dialog.Title>Novo Medicamento</Dialog.Title>
                    <Dialog.Description size="2" mb="4">
                        Adicione um novo medicamento
                    </Dialog.Description>

                    <Flex direction="column" gap="3">
                        <label>
                            <Text as="div" size="2" mb="1" weight="bold">
                                Medicamento
                            </Text>
                            <TextField.Root
                                defaultValue=""
                                placeholder="Nome do medicamento"
                            />
                        </label>
                        <label>
                            <Text as="div" size="2" mb="1" weight="bold">
                                Miligramas
                            </Text>
                            <TextField.Root
                                defaultValue=""
                                placeholder="Mg do medicamento"
                            />
                        </label>
                        <label>
                            <Text as="div" size="2" mb="1" weight="bold">
                                Quantidade
                            </Text>
                            <TextField.Root
                                defaultValue=""
                                placeholder="Quantidade do medicamento"
                            />
                        </label>
                        <label>
                            <Text as="div" size="2" mb="1" weight="bold">
                                Início
                            </Text>
                            <TextField.Root
                                defaultValue=""
                                placeholder="Início do medicamento"
                            />
                        </label>
                        <label>
                            <Text as="div" size="2" mb="1" weight="bold">
                                Intervalo
                            </Text>
                            <TextField.Root
                                defaultValue=""
                                placeholder="Intervalo do medicamento"
                            />
                        </label>
                    </Flex>

                    <Flex gap="3" mt="4" justify="end">
                        <Dialog.Close>
                            <Button variant="soft" color="gray">
                                Cancelar
                            </Button>
                        </Dialog.Close>
                        <Dialog.Close>
                            <Button>
                                Salvar
                            </Button>
                        </Dialog.Close>
                    </Flex>
                </Dialog.Content>
            </Dialog.Root>
        </div>
    )
}