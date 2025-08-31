import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt } from "@graphprotocol/graph-ts"
import { ValueStored } from "../generated/Storage/Storage"

export function createValueStoredEvent(
  user: Address,
  oldValue: BigInt,
  newValue: BigInt,
  timestamp: BigInt
): ValueStored {
  let valueStoredEvent = changetype<ValueStored>(newMockEvent())

  valueStoredEvent.parameters = new Array()

  valueStoredEvent.parameters.push(
    new ethereum.EventParam("user", ethereum.Value.fromAddress(user))
  )
  valueStoredEvent.parameters.push(
    new ethereum.EventParam(
      "oldValue",
      ethereum.Value.fromUnsignedBigInt(oldValue)
    )
  )
  valueStoredEvent.parameters.push(
    new ethereum.EventParam(
      "newValue",
      ethereum.Value.fromUnsignedBigInt(newValue)
    )
  )
  valueStoredEvent.parameters.push(
    new ethereum.EventParam(
      "timestamp",
      ethereum.Value.fromUnsignedBigInt(timestamp)
    )
  )

  return valueStoredEvent
}
