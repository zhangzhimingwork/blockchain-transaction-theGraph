import { ValueStored as ValueStoredEvent } from "../generated/Storage/Storage"
import { ValueStored } from "../generated/schema"

export function handleValueStored(event: ValueStoredEvent): void {
  let entity = new ValueStored(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.user = event.params.user
  entity.oldValue = event.params.oldValue
  entity.newValue = event.params.newValue
  entity.timestamp = event.params.timestamp

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}
