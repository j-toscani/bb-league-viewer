import type { League } from '@/payload-types'
import type { CollectionConfig, FilterOptionsProps } from 'payload'

type Matchday = NonNullable<League['matchdays']>[number]

export const Leagues: CollectionConfig = {
  slug: 'leagues',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'League Name',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'playoffSpots',
          type: 'number',
          label: 'Playoff Spots',
          min: 0,
          admin: {
            step: 1,
            description:
              'Teams that qualify directly. Leave empty for automatic (top half).',
          },
        },
        {
          name: 'wildcardSpots',
          type: 'number',
          label: 'Wildcard Spots',
          min: 0,
          admin: {
            step: 1,
            description:
              'Teams that play for the wildcard. 0 = no wildcard. Leave empty for automatic (up to 2).',
          },
        },
      ],
    },
    {
      name: 'matchdays',
      type: 'array',
      label: 'Matchdays',
      admin: {
        components: {
          RowLabel: {
            path: '@/components/MatchdayRowLabel',
          },
        },
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          label: 'Matchday Name',
        },
        {
          name: 'matchups',
          type: 'relationship',
          relationTo: 'matchups',
          hasMany: true,
          label: 'Matchups',
          filterOptions: ({ data, siblingData }: FilterOptionsProps<League>) => {
            const matchdays = data?.matchdays ?? []
            const allUsedIds = matchdays
              .flatMap((md) => md.matchups ?? [])
              .filter((id): id is number => typeof id === 'number')

            const sibling = siblingData as Partial<Matchday> | undefined
            const currentIds =
              sibling?.matchups?.filter((id): id is number => typeof id === 'number') ?? []

            const idsToExclude = allUsedIds.filter((id) => !currentIds.includes(id))

            return {
              id: { not_in: idsToExclude },
            }
          },
        },
      ],
    },
  ],
}
