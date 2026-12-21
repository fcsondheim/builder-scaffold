import { useSmartObject } from '@evefrontier/dapp-kit'

export function AssemblyInfo() {
  /**
   * STEP 4 — useSmartObject() (@evefrontier/dapp-kit) selects the entity from URL params (?itemId=&tenant=) or VITE_OBJECT_ID and reads it via the kit's GraphQL. Returns entity, entityOwner, loading, error, refetch. Render name, power, id, owner.
   */
  const { entity, entityOwner, loading, error } = useSmartObject()

  if (loading) return <div>Loading assembly...</div>
  if (error) return <div>Error: {error}</div>
  if (!entity) return <div>No assembly found</div>

  return (
    <div>
      <p>Name: {entity.metadata?.name || entity.key.id}</p>
      <p>
        Power:{' '}
        {entity.powerGrid ? (entity.powerGrid.on ? 'on' : 'off') : 'none'}
      </p>
      <p>Item ID: {entity.key.id}</p>
      <p>ID: {entity.id}</p>
      <p>
        Owner:{' '}
        {entityOwner?.character?.metadata?.name ??
          entityOwner?.walletAddress ??
          'unknown'}
      </p>
    </div>
  )
}
