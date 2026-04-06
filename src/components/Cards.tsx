import { Avatar, Box, Card, Flex, Text, } from "@radix-ui/themes";
import remedio from "../assets/remedio.png"

export default function Cards() {

    return (
        <div className="pt-3">
            <Box maxWidth="390px">
                <Card style={{height: "140px"}} className="bg-cards-blackgraund">
                    <Flex gap="9" align="center">
                        <Avatar
                            size="3"
                            src={remedio}
                            radius="medium"
                            fallback="R"
                            className="bg-cards-blackgraund"
                        />
                        <Box>
                            <Text as="div" size="3" weight="bold">
                                Amoxicilina
                            </Text>
                            <Text as="div" size="2" color="gray">
                                500mg - 1 cápsula
                            </Text>
                        </Box>

                        <Box>
                            <Text as="div" size="3" weight="bold">
                                08:00
                            </Text>
                            <Text>
                                a cada 8H
                            </Text>
                        </Box>
                    </Flex>
                    <Flex>
                        <Box className="pt-12">
                            <Text as="div" size="1" color="gray">
                                Proxima dose em {} 6 horas
                            </Text>
                        </Box>
                    </Flex>
                </Card>
            </Box>
        </div>
    )
}